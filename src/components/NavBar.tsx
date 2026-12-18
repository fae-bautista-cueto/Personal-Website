import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, RotateCcw } from 'lucide-react';
import { ROOM_EXHIBITS, type SectionId } from '../data/exhibitionData';

export interface NavBarProps {
  /** Currently active section (either zoomed in the 3D room or open as a full-page view) */
  activeSection: SectionId | null;
  /** Whether a full-page exhibition view is currently open */
  isInFullPage: boolean;
  /** Returns to wide establishing 3D room view */
  onReturnToRoom: () => void;
  /** Navigates to one of the 5 sections */
  onSelectSection: (sectionId: SectionId) => void;
  /** Optional external override to force expanded state */
  forceExpanded?: boolean;
}

const IDLE_COLLAPSE_MS = 1800;
const INITIAL_REVEAL_MS = 2000;

export function NavBar({
  activeSection,
  isInFullPage,
  onReturnToRoom,
  onSelectSection,
  forceExpanded = false,
}: NavBarProps) {
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const collapseTimerRef = useRef<number | null>(null);

  // Refs avoid stale closures & prevent pointer/focus changes from re-triggering route-reveal effects
  const isPointerOverBarRef = useRef(false);
  const isFocusWithinRef = useRef(false);
  const isTouchPinnedRef = useRef(false);
  const isPinnedOpenRef = useRef(false);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [isTouchPinned, setIsTouchPinned] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const activeMeta = activeSection
    ? ROOM_EXHIBITS.find((e) => e.id === activeSection) ?? null
    : null;

  const isPinnedOpen = forceExpanded || reducedMotion || isLightboxOpen;
  isPinnedOpenRef.current = isPinnedOpen;
  isTouchPinnedRef.current = isTouchPinned;

  const shouldShowExpanded = isPinnedOpen || isExpanded;

  const clearCollapseTimer = useCallback(() => {
    if (collapseTimerRef.current !== null) {
      window.clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
  }, []);

  const scheduleCollapse = useCallback(
    (delayMs: number = IDLE_COLLAPSE_MS) => {
      clearCollapseTimer();
      if (
        isPinnedOpenRef.current ||
        isPointerOverBarRef.current ||
        isFocusWithinRef.current ||
        isTouchPinnedRef.current
      ) {
        return;
      }
      collapseTimerRef.current = window.setTimeout(() => {
        collapseTimerRef.current = null;
        if (
          !isPinnedOpenRef.current &&
          !isPointerOverBarRef.current &&
          !isFocusWithinRef.current &&
          !isTouchPinnedRef.current
        ) {
          setIsExpanded(false);
        }
      }, delayMs);
    },
    [clearCollapseTimer],
  );

  // Track prefers-reduced-motion dynamically with clean listener cleanup
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  // Detect any open certificate / case-study / comparison lightbox (`role="dialog" aria-modal="true"`)
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const checkLightbox = () => {
      const hasModal = document.querySelector('[role="dialog"][aria-modal="true"]') !== null;
      setIsLightboxOpen(hasModal);
    };
    checkLightbox();
    const observer = new MutationObserver(checkLightbox);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  // Briefly reveal when switching room <-> full-page section, then smoothly collapse on idle
  useEffect(() => {
    setIsTouchPinned(false);
    isTouchPinnedRef.current = false;
    setIsExpanded(true);
    scheduleCollapse(INITIAL_REVEAL_MS);
    return clearCollapseTimer;
  }, [activeSection, isInFullPage, scheduleCollapse, clearCollapseTimer]);

  // When un-pinning (e.g., closing a lightbox), resume normal idle auto-collapse
  useEffect(() => {
    if (isPinnedOpen) {
      clearCollapseTimer();
      setIsExpanded(true);
    } else {
      scheduleCollapse(IDLE_COLLAPSE_MS);
    }
  }, [isPinnedOpen, clearCollapseTimer, scheduleCollapse]);

  // Collapse promptly when the user scrolls inside any full-page section (unless hovered/focused/pinned)
  useEffect(() => {
    const onScroll = (e: Event) => {
      if (
        isPinnedOpenRef.current ||
        isPointerOverBarRef.current ||
        isFocusWithinRef.current
      ) {
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && navContainerRef.current?.contains(target)) return;
      if (target && typeof target.scrollTop === 'number' && target.scrollTop > 20) {
        clearCollapseTimer();
        isTouchPinnedRef.current = false;
        setIsTouchPinned(false);
        setIsExpanded(false);
      }
    };
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => window.removeEventListener('scroll', onScroll, { capture: true });
  }, [clearCollapseTimer]);

  // Collapse mobile/touch-pinned bar when tapping anywhere outside the nav
  useEffect(() => {
    if (!isTouchPinned) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && navContainerRef.current && !navContainerRef.current.contains(target)) {
        isTouchPinnedRef.current = false;
        setIsTouchPinned(false);
        setIsExpanded(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => window.removeEventListener('pointerdown', onPointerDown, true);
  }, [isTouchPinned]);

  // Clean up any pending timer on unmount
  useEffect(() => clearCollapseTimer, [clearCollapseTimer]);

  // Top 56px invisible trigger strip: glides nav down and starts auto-collapse unless cursor enters the bar
  const handleTriggerStripEnter = () => {
    setIsExpanded(true);
    scheduleCollapse(IDLE_COLLAPSE_MS);
  };

  const handleBarEnter = () => {
    isPointerOverBarRef.current = true;
    clearCollapseTimer();
    setIsExpanded(true);
  };

  const handleBarLeave = () => {
    isPointerOverBarRef.current = false;
    scheduleCollapse(IDLE_COLLAPSE_MS);
  };

  const handleFocusCapture = () => {
    isFocusWithinRef.current = true;
    clearCollapseTimer();
    setIsExpanded(true);
  };

  const handleBlurCapture = () => {
    window.requestAnimationFrame(() => {
      const inside =
        navContainerRef.current !== null &&
        document.activeElement !== null &&
        navContainerRef.current.contains(document.activeElement);
      isFocusWithinRef.current = inside;
      if (!inside) {
        scheduleCollapse(IDLE_COLLAPSE_MS);
      }
    });
  };

  const handlePeekTap = () => {
    clearCollapseTimer();
    isTouchPinnedRef.current = true;
    setIsTouchPinned(true);
    setIsExpanded(true);
  };

  const handleSelectNavSection = (id: SectionId) => {
    isTouchPinnedRef.current = false;
    setIsTouchPinned(false);
    onSelectSection(id);
  };

  const handleRoomClick = () => {
    isTouchPinnedRef.current = false;
    setIsTouchPinned(false);
    onReturnToRoom();
  };

  const peekLabel = activeMeta ? activeMeta.label : '3D Room';

  return (
    <div
      ref={navContainerRef}
      data-route={activeSection ?? 'room'}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      className="no-print pointer-events-none fixed inset-x-0 top-0 z-[70]"
    >
      {/* Invisible 56px Top Hover-Trigger Strip so users never hunt for a 10px sliver */}
      <div
        aria-hidden="true"
        onPointerEnter={handleTriggerStripEnter}
        className={`fixed inset-x-0 top-0 h-[56px] ${
          shouldShowExpanded ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      />

      {/* Full Curved Floating Navigation Strip */}
      <header
        onPointerEnter={handleBarEnter}
        onPointerLeave={handleBarLeave}
        style={{
          transform: shouldShowExpanded
            ? 'translate3d(0, 0, 0)'
            : 'translate3d(0, calc(-100% + 10px), 0)',
          transition: reducedMotion
            ? 'none'
            : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease',
        }}
        className="pointer-events-auto relative mx-auto w-full max-w-[1380px] px-3 pt-3 sm:px-6 sm:pt-3.5"
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-[28px] border border-[#1E1C1A]/10 bg-[#FFFCF8]/94 px-3 py-2 shadow-[0_18px_46px_-22px_rgba(30,28,26,0.18)] backdrop-blur-md transition-opacity duration-300 md:flex-nowrap md:rounded-full sm:px-4 ${
            shouldShowExpanded ? 'opacity-100' : 'opacity-85'
          }`}
        >
          {/* Left: Room Trigger + Editorial Wordmark & Active Mono Index */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleRoomClick}
              title={
                isInFullPage
                  ? 'Zoom back out to 3D Museum Room (Esc)'
                  : 'Reset camera to wide gallery view (Esc)'
              }
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                isInFullPage
                  ? 'bg-[#1E1C1A] text-[#FFFCF8] hover:bg-[#D94E3B]'
                  : 'border border-[#1E1C1A]/12 bg-[#FAF2EE] text-[#1E1C1A] hover:border-[#D94E3B] hover:bg-[#D94E3B] hover:text-[#FFFCF8]'
              }`}
            >
              {isInFullPage ? (
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Room</span>
            </button>

            <button
              type="button"
              onClick={handleRoomClick}
              className="hidden cursor-pointer items-center gap-2 rounded-full px-2 py-1 text-left transition-colors hover:text-[#A63324] sm:inline-flex"
            >
              <span className="font-serif text-[20px] leading-none tracking-tight text-[#1E1C1A]">
                Faye Bautista
              </span>
              {activeMeta && (
                <>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D94E3B]" aria-hidden="true" />
                  <span className="font-mono-index hidden text-[10px] font-medium tabular-nums text-[#524B47] uppercase lg:inline">
                    [ {activeMeta.accession} · {activeMeta.label} ]
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Right: 5 Section Navigation Links */}
          <nav
            aria-label="Exhibition sections"
            className="page-scroll flex max-w-full items-center gap-1 overflow-x-auto"
          >
            {ROOM_EXHIBITS.map((exhibit) => {
              const isCurrent = activeSection === exhibit.id;
              return (
                <button
                  key={exhibit.id}
                  type="button"
                  onClick={() => handleSelectNavSection(exhibit.id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 sm:px-3.5 ${
                    isCurrent
                      ? 'bg-[#1E1C1A] text-[#FFFCF8] shadow-[0_8px_20px_-10px_rgba(30,28,26,0.5)]'
                      : 'text-[#524B47] hover:bg-[#F9D8E4]/55 hover:text-[#1E1C1A]'
                  }`}
                >
                  {exhibit.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Slim Curved Peek Pill (visible when collapsed — shows Room + active section name only) */}
      <div
        className={`fixed inset-x-0 top-2.5 flex justify-center px-4 transition-all duration-300 ${
          shouldShowExpanded
            ? 'pointer-events-none -translate-y-2 scale-95 opacity-0'
            : 'pointer-events-none translate-y-0 scale-100 opacity-100'
        }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <button
          type="button"
          onClick={handlePeekTap}
          onPointerEnter={handleTriggerStripEnter}
          aria-expanded={shouldShowExpanded}
          aria-label={`Expand navigation bar — currently in ${peekLabel}`}
          tabIndex={shouldShowExpanded ? -1 : 0}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1E1C1A]/12 bg-[#FFFCF8]/95 px-3.5 py-1.5 text-[11px] font-medium text-[#1E1C1A] shadow-[0_10px_24px_-14px_rgba(30,28,26,0.22)] backdrop-blur-md transition-colors hover:bg-[#FAF2EE] ${
            shouldShowExpanded ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#D94E3B]"
          />
          <span className="font-mono-index text-[10px] font-medium tracking-wider text-[#524B47] uppercase">
            Room
          </span>
          <span aria-hidden="true" className="text-[#1E1C1A]/25">
            /
          </span>
          <span className="font-serif text-[15px] leading-none text-[#1E1C1A]">{peekLabel}</span>
          <ChevronDown className="h-3 w-3 text-[#D94E3B]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
