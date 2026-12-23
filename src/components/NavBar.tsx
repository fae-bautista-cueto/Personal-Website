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

      {/* Printed Zine Running Masthead Navigation Strip */}
      <header
        onPointerEnter={handleBarEnter}
        onPointerLeave={handleBarLeave}
        style={{
          transform: shouldShowExpanded
            ? 'translate3d(0, 0, 0)'
            : 'translate3d(0, calc(-100% + 10px), 0)',
          transition: reducedMotion
            ? 'none'
            : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease',
        }}
        className="pointer-events-auto relative mx-auto w-full max-w-[1380px] px-3 pt-3 sm:px-6 sm:pt-3.5"
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-3 py-2 shadow-[4px_4px_0_#111111] transition-opacity duration-300 md:flex-nowrap sm:px-4 ${
            shouldShowExpanded ? 'opacity-100' : 'opacity-90'
          }`}
        >
          {/* Left: Room Trigger + Editorial Masthead Wordmark & Active Mono Index */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleRoomClick}
              title={
                isInFullPage
                  ? 'Zoom back out to 3D Museum Room (Esc)'
                  : 'Reset camera to wide gallery view (Esc)'
              }
              className={`font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#111111] px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] uppercase transition-all whitespace-nowrap shrink-0 ${
                isInFullPage
                  ? 'bg-[#111111] text-[#F6F4EF] hover:bg-[#C81D25] hover:border-[#C81D25]'
                  : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#F6F4EF]'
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
              className="hidden cursor-pointer items-center gap-2.5 px-1.5 py-0.5 text-left transition-colors hover:text-[#C81D25] sm:inline-flex"
            >
              <span className="font-serif text-[22px] leading-none tracking-[-0.03em] text-[#111111]">
                Faye Bautista
              </span>
              {activeMeta && (
                <>
                  <span className="h-3.5 w-[1.5px] bg-[#C81D25]" aria-hidden="true" />
                  <span className="font-mono-index hidden text-[10px] font-medium tracking-[0.1em] tabular-nums text-[#C81D25] uppercase lg:inline">
                    {activeMeta.accession} / {activeMeta.label}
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
                  className={`font-mono-index cursor-pointer rounded-[2px] px-3 py-1.5 text-[11px] font-medium tracking-[0.04em] uppercase transition-all whitespace-nowrap shrink-0 sm:px-3.5 ${
                    isCurrent
                      ? 'border border-[#111111] bg-[#111111] text-[#FFFFFF] shadow-[2px_2px_0_#C81D25]'
                      : 'border border-transparent text-[#42403C] hover:border-[#111111] hover:bg-[#FFFFFF] hover:text-[#111111]'
                  }`}
                >
                  {exhibit.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Sharp Zine Stamp Peek Tab (visible when collapsed) */}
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
          className={`inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-1.5 text-[11px] font-medium text-[#111111] shadow-[3px_3px_0_#111111] transition-colors hover:bg-[#F6F4EF] ${
            shouldShowExpanded ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 bg-[#C81D25]"
          />
          <span className="font-mono-index text-[10px] font-medium tracking-[0.1em] text-[#42403C] uppercase">
            INDEX
          </span>
          <span aria-hidden="true" className="text-[#111111]/35">
            /
          </span>
          <span className="font-serif text-[16px] leading-none tracking-[-0.02em] text-[#111111]">
            {peekLabel}
          </span>
          <ChevronDown className="h-3 w-3 text-[#C81D25]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
