import { useCallback, useEffect, useState } from 'react';
import {
  ROOM_EXHIBITS,
  type LegalPageId,
  type SectionId,
} from './data/exhibitionData';
import { ArtworkInspectProvider } from './components/ArtworkInspectModal';
import { ExhibitFacetHost } from './components/ExhibitFacetHost';
import { MuseumRoomCanvas } from './components/MuseumRoomCanvas';
import { NavBar } from './components/NavBar';
import { NotFoundView } from './components/views/NotFoundView';

const VALID_SECTIONS = new Set<SectionId>(ROOM_EXHIBITS.map((e) => e.id));
const VALID_LEGAL_PAGES = new Set<LegalPageId>(['privacy', 'terms']);

interface ParsedRoute {
  section: SectionId | null;
  legalPage: LegalPageId | null;
  unknownPath: string | null;
}

function readRouteFromLocation(): ParsedRoute {
  if (typeof window === 'undefined') {
    return { section: null, legalPage: null, unknownPath: null };
  }

  const rawHash = window.location.hash.replace(/^#\/?/, '').trim();
  if (rawHash) {
    const topSegment = rawHash.split('/')[0];
    if (VALID_SECTIONS.has(topSegment as SectionId)) {
      return { section: topSegment as SectionId, legalPage: null, unknownPath: null };
    }
    if (VALID_LEGAL_PAGES.has(topSegment as LegalPageId)) {
      return { section: null, legalPage: topSegment as LegalPageId, unknownPath: null };
    }
    return { section: null, legalPage: null, unknownPath: `#/${rawHash}` };
  }

  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (cleanPath !== '/' && cleanPath !== '/index.html') {
    const pathSegment = cleanPath.replace(/^\//, '').split('/')[0];
    if (VALID_SECTIONS.has(pathSegment as SectionId)) {
      return { section: pathSegment as SectionId, legalPage: null, unknownPath: null };
    }
    if (VALID_LEGAL_PAGES.has(pathSegment as LegalPageId)) {
      return { section: null, legalPage: pathSegment as LegalPageId, unknownPath: null };
    }
    return { section: null, legalPage: null, unknownPath: cleanPath };
  }

  return { section: null, legalPage: null, unknownPath: null };
}

function writeRouteHash(routeId: SectionId | LegalPageId | null) {
  const targetHash = routeId ? `#/${routeId}` : '';
  if (routeId && window.location.hash.startsWith(`${targetHash}/`)) {
    return;
  }
  if (window.location.hash === targetHash && window.location.pathname === '/') return;
  if (targetHash) {
    window.history.replaceState(null, '', `/${targetHash}`);
  } else {
    window.history.replaceState(null, '', '/' + window.location.search);
  }
}

function isEditableElement(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
}

export default function App() {
  const initialRoute = readRouteFromLocation();
  const [activeSection, setActiveSection] = useState<SectionId | null>(initialRoute.section);
  const [openPageSection, setOpenPageSection] = useState<SectionId | null>(initialRoute.section);
  const [openLegalPage, setOpenLegalPage] = useState<LegalPageId | null>(initialRoute.legalPage);
  const [unknownRoutePath, setUnknownRoutePath] = useState<string | null>(initialRoute.unknownPath);
  const [inSalonWall, setInSalonWall] = useState(false);
  const [resetNonce, setResetNonce] = useState(0);

  // Triggered when clicking a 3D exhibit in the room or the room's quick-jump chips:
  // zooms the 3D camera smoothly into the exhibit, then transitions into the full-page view.
  const handleSelectSectionFromRoom = useCallback((sectionId: SectionId) => {
    setUnknownRoutePath(null);
    setOpenLegalPage(null);
    setInSalonWall(false);
    setOpenPageSection(null);
    setActiveSection(sectionId);
    setResetNonce((n) => n + 1);
    writeRouteHash(sectionId);
  }, []);

  // Triggered from the unified NavBar while already inside a full-page route (or skip-to-index):
  // switches directly to the target full-page route and keeps the underlying 3D camera synced.
  const handleSwitchSectionFromPage = useCallback((sectionId: SectionId) => {
    setUnknownRoutePath(null);
    setOpenLegalPage(null);
    setInSalonWall(false);
    setActiveSection(sectionId);
    setOpenPageSection(sectionId);
    setResetNonce((n) => n + 1);
    writeRouteHash(sectionId);
  }, []);

  const handleOpenLegalPage = useCallback((page: LegalPageId) => {
    setUnknownRoutePath(null);
    setInSalonWall(false);
    setOpenPageSection(null);
    setActiveSection(null);
    setOpenLegalPage(page);
    writeRouteHash(page);
  }, []);

  const handleNavSelectSection = useCallback(
    (sectionId: SectionId) => {
      if (openPageSection || openLegalPage || unknownRoutePath) {
        handleSwitchSectionFromPage(sectionId);
      } else {
        handleSelectSectionFromRoom(sectionId);
      }
    },
    [
      openPageSection,
      openLegalPage,
      unknownRoutePath,
      handleSwitchSectionFromPage,
      handleSelectSectionFromRoom,
    ],
  );

  // Returns smoothly to the 100dvh 3D room with camera zoom-out
  const handleReturnToRoom = useCallback(() => {
    setUnknownRoutePath(null);
    setOpenLegalPage(null);
    setInSalonWall(false);
    setOpenPageSection(null);
    setActiveSection(null);
    setResetNonce((n) => n + 1);
    writeRouteHash(null);
  }, []);

  const handleTweenArrived = useCallback((sectionId: SectionId | null) => {
    setOpenPageSection(sectionId);
  }, []);

  // Keep browser hash & popstate navigation synced
  useEffect(() => {
    const onLocationChange = () => {
      const next = readRouteFromLocation();
      setUnknownRoutePath(next.unknownPath);
      setOpenLegalPage(next.legalPage);
      setInSalonWall(false);
      setActiveSection(next.section);
      setOpenPageSection(next.section);
      setResetNonce((n) => n + 1);
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  // Escape key returns smoothly to the wide establishing 3D room view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !inSalonWall) {
        handleReturnToRoom();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleReturnToRoom, inSalonWall]);

  // Silent, unobtrusive client-side content-protection deterrents (no alert popups)
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.tagName === 'IMG' ||
        target.tagName === 'CANVAS' ||
        Boolean(target.closest('[data-protected-media="true"]'))
      ) {
        e.preventDefault();
      }
    };

    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.tagName === 'IMG' ||
        Boolean(target.closest('[data-protected-media="true"]'))
      ) {
        e.preventDefault();
      }
    };

    const onProtectedKeyDown = (e: KeyboardEvent) => {
      if (isEditableElement(e.target) || isEditableElement(document.activeElement)) {
        return;
      }

      if (e.key === 'PrintScreen') {
        e.preventDefault();
        return;
      }

      if (e.ctrlKey || e.metaKey) {
        const key = e.key.toLowerCase();
        if (key === 's' || key === 'c' || key === 'u') {
          e.preventDefault();
        }
      }
    };

    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('dragstart', onDragStart);
    window.addEventListener('keydown', onProtectedKeyDown);

    return () => {
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('dragstart', onDragStart);
      window.removeEventListener('keydown', onProtectedKeyDown);
    };
  }, []);

  const hasFullPageOverlay = Boolean(openPageSection || openLegalPage || unknownRoutePath);

  return (
    <ArtworkInspectProvider>
      <div
        data-route="room"
        className="relative h-[100dvh] w-full overflow-hidden bg-[#EDE9E1] text-[#1C1917]"
      >
        {/* Full-Width Horizontal Top Navigation Bar */}
        <NavBar
          activeSection={openPageSection ?? activeSection}
          hasActiveOverlay={hasFullPageOverlay}
          onReturnHome={handleReturnToRoom}
          onSelectSection={handleNavSelectSection}
          onOpenLegal={handleOpenLegalPage}
        />

        {/* Full-Viewport 100dvh 3D Interactive Room */}
        <main className="no-print h-full w-full">
          <MuseumRoomCanvas
            activeSection={activeSection}
            resetNonce={resetNonce}
            isOccluded={hasFullPageOverlay}
            onSelectSection={handleSelectSectionFromRoom}
            onTweenArrived={handleTweenArrived}
            onSkipToIndex={() => handleSwitchSectionFromPage('my-work')}
            onSalonModeChange={setInSalonWall}
          />
        </main>

        {/* Unified Non-Overlapping Desktop/Tablet Bottom HUD Bar (Main 3D Room only) */}
        {!activeSection && !hasFullPageOverlay && !inSalonWall && (
          <div className="no-print pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-20 hidden items-center justify-between gap-3 px-5 md:flex lg:px-7">
            {/* Left: Quiet Handwritten Signature */}
            <div aria-hidden="true" className="shrink-0 select-none">
              <div className="museum-glass rounded-full border border-[#1C1917]/10 px-4 py-1.5 shadow-[0_6px_22px_rgba(28,25,23,0.05)]">
                <p className="font-script text-[19px] leading-none font-medium text-[#1C1917]/80 lg:text-[21px]">
                  welcome to my brain · fae
                </p>
              </div>
            </div>

            {/* Center: Room Hint (only on wide xl+ viewports where there is true breathing room) */}
            <p className="museum-glass font-mono-index hidden min-w-0 truncate rounded-full border border-[#1C1917]/12 px-4 py-2 text-[10px] font-normal tracking-[0.14em] text-[#57534E] uppercase shadow-[0_8px_28px_rgba(28,25,23,0.06)] xl:inline-block">
              <span className="text-[#1C1917]/35">[</span> DRAG TO ORBIT · SCROLL TO ZOOM · CLICK
              ANY EXHIBIT <span className="text-[#1C1917]/35">]</span>
            </p>

            {/* Right: Legal Links + Skip-to-Index side by side in a clean flex row */}
            <div className="pointer-events-auto flex shrink-0 items-center gap-2">
              <div className="museum-glass flex items-center gap-2 rounded-full border border-[#1C1917]/12 px-3.5 py-2 font-mono-index text-[10px] tracking-[0.13em] text-[#78716C] uppercase shadow-[0_8px_28px_rgba(28,25,23,0.06)]">
                <button
                  type="button"
                  onClick={() => handleOpenLegalPage('privacy')}
                  className="cursor-pointer transition-colors hover:text-[#1C1917]"
                >
                  Privacy
                </button>
                <span aria-hidden="true" className="text-[#1C1917]/25">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenLegalPage('terms')}
                  className="cursor-pointer transition-colors hover:text-[#1C1917]"
                >
                  Terms
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleSwitchSectionFromPage('my-work')}
                className="museum-glass font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/12 px-4 py-2 text-[10px] font-normal tracking-[0.1em] text-[#57534E] lowercase shadow-[0_8px_28px_rgba(28,25,23,0.06)] transition-all duration-200 hover:border-[#1C1917]/28 hover:bg-[#FAF8F5]/95 hover:text-[#1C1917] whitespace-nowrap"
              >
                <span>skip to index →</span>
              </button>
            </div>
          </div>
        )}

        {/* Mobile Reflowed Bottom Floating Bar — Compact, Non-Overlapping, Safe-Area Pinned */}
        {!activeSection && !hasFullPageOverlay && !inSalonWall && (
          <div className="no-print pointer-events-none fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 flex justify-center md:hidden">
            <div className="museum-glass pointer-events-auto w-full max-w-[420px] rounded-[18px] border border-[#1C1917]/12 px-3 pt-2 pb-1 shadow-[0_10px_30px_rgba(28,25,23,0.08)]">
              <div className="flex items-center justify-between gap-2 border-b border-[#1C1917]/10 pb-1.5">
                <p className="font-script truncate text-[16.5px] leading-none font-medium text-[#1C1917]/82 select-none">
                  welcome to my brain · fae
                </p>
                <span className="font-mono-index shrink-0 text-[9px] tracking-[0.11em] text-[#78716C] uppercase select-none">
                  ← pan room →
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center font-mono-index text-[10px] tracking-[0.12em] text-[#57534E] uppercase">
                  <button
                    type="button"
                    onClick={() => handleOpenLegalPage('privacy')}
                    className="inline-flex min-h-[44px] cursor-pointer items-center px-1.5 transition-colors active:text-[#1C1917]"
                  >
                    Privacy
                  </button>
                  <span aria-hidden="true" className="text-[#1C1917]/25">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenLegalPage('terms')}
                    className="inline-flex min-h-[44px] cursor-pointer items-center px-1.5 transition-colors active:text-[#1C1917]"
                  >
                    Terms
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleSwitchSectionFromPage('my-work')}
                  className="font-mono-index inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[#1C1917]/14 bg-[#FAF8F5]/95 px-3.5 text-[10px] font-medium tracking-[0.09em] text-[#1C1917] lowercase transition-colors active:bg-[#EDE9E1] whitespace-nowrap"
                >
                  <span>skip to index →</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Full-Page Route Layer (5 Sections + Privacy / Terms) */}
        <ExhibitFacetHost
          openSection={openPageSection}
          openLegalPage={openLegalPage}
          onBackToRoom={handleReturnToRoom}
          onSwitchSection={handleSwitchSectionFromPage}
          onOpenLegal={handleOpenLegalPage}
        />

        {/* 404 / Unknown Route Fallback */}
        {unknownRoutePath && (
          <NotFoundView
            unknownPath={unknownRoutePath}
            onReturnToRoom={handleReturnToRoom}
            onJumpToSection={handleSwitchSectionFromPage}
          />
        )}
      </div>
    </ArtworkInspectProvider>
  );
}
