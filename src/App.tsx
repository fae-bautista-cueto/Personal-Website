import { useCallback, useEffect, useState } from 'react';
import { ROOM_EXHIBITS, type SectionId } from './data/exhibitionData';
import { ArtworkInspectProvider } from './components/ArtworkInspectModal';
import { ExhibitFacetHost } from './components/ExhibitFacetHost';
import { MuseumRoomCanvas } from './components/MuseumRoomCanvas';
import { NavBar } from './components/NavBar';
import { NotFoundView } from './components/views/NotFoundView';

const VALID_SECTIONS = new Set<SectionId>(ROOM_EXHIBITS.map((e) => e.id));

interface ParsedRoute {
  section: SectionId | null;
  unknownPath: string | null;
}

function readRouteFromLocation(): ParsedRoute {
  if (typeof window === 'undefined') {
    return { section: null, unknownPath: null };
  }

  const rawHash = window.location.hash.replace(/^#\/?/, '').trim();
  if (rawHash) {
    const topSegment = rawHash.split('/')[0] as SectionId;
    if (VALID_SECTIONS.has(topSegment)) {
      return { section: topSegment, unknownPath: null };
    }
    return { section: null, unknownPath: `#/${rawHash}` };
  }

  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (cleanPath !== '/' && cleanPath !== '/index.html') {
    const pathSegment = cleanPath.replace(/^\//, '').split('/')[0] as SectionId;
    if (VALID_SECTIONS.has(pathSegment)) {
      return { section: pathSegment, unknownPath: null };
    }
    return { section: null, unknownPath: cleanPath };
  }

  return { section: null, unknownPath: null };
}

function writeSectionHash(sectionId: SectionId | null) {
  const targetHash = sectionId ? `#/${sectionId}` : '';
  if (sectionId && window.location.hash.startsWith(`${targetHash}/`)) {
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
  const [unknownRoutePath, setUnknownRoutePath] = useState<string | null>(initialRoute.unknownPath);
  const [inSalonWall, setInSalonWall] = useState(false);
  const [resetNonce, setResetNonce] = useState(0);

  // Triggered when clicking a 3D exhibit in the room or the room's quick-jump chips:
  // zooms the 3D camera smoothly into the exhibit, then transitions into the full-page view.
  const handleSelectSectionFromRoom = useCallback((sectionId: SectionId) => {
    setUnknownRoutePath(null);
    setInSalonWall(false);
    setOpenPageSection(null);
    setActiveSection(sectionId);
    setResetNonce((n) => n + 1);
    writeSectionHash(sectionId);
  }, []);

  // Triggered from the unified NavBar while already inside a full-page route (or skip-to-index):
  // switches directly to the target full-page route and keeps the underlying 3D camera synced.
  const handleSwitchSectionFromPage = useCallback((sectionId: SectionId) => {
    setUnknownRoutePath(null);
    setInSalonWall(false);
    setActiveSection(sectionId);
    setOpenPageSection(sectionId);
    setResetNonce((n) => n + 1);
    writeSectionHash(sectionId);
  }, []);

  const handleNavSelectSection = useCallback(
    (sectionId: SectionId) => {
      if (openPageSection || unknownRoutePath) {
        handleSwitchSectionFromPage(sectionId);
      } else {
        handleSelectSectionFromRoom(sectionId);
      }
    },
    [openPageSection, unknownRoutePath, handleSwitchSectionFromPage, handleSelectSectionFromRoom],
  );

  // Returns smoothly to the 100dvh 3D museum room with camera zoom-out
  const handleReturnToRoom = useCallback(() => {
    setUnknownRoutePath(null);
    setInSalonWall(false);
    setOpenPageSection(null);
    setActiveSection(null);
    setResetNonce((n) => n + 1);
    writeSectionHash(null);
  }, []);

  const handleTweenArrived = useCallback((sectionId: SectionId | null) => {
    setOpenPageSection(sectionId);
  }, []);

  // Keep browser hash & popstate navigation synced
  useEffect(() => {
    const onLocationChange = () => {
      const next = readRouteFromLocation();
      setUnknownRoutePath(next.unknownPath);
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

  return (
    <ArtworkInspectProvider>
      <div
        data-route="room"
        className="relative h-[100dvh] w-full overflow-hidden bg-[#EDE9E1] text-[#1C1917]"
      >
        {/* Full-Width Horizontal Top Navigation Bar (shared across 3D room & all 5 full-page views) */}
        <NavBar
          activeSection={openPageSection ?? activeSection}
          isInFullPage={Boolean(openPageSection || unknownRoutePath)}
          onReturnToRoom={handleReturnToRoom}
          onSelectSection={handleNavSelectSection}
        />

        {/* Full-Viewport 100dvh 3D Interactive Museum Room */}
        <main className="no-print h-full w-full">
          <MuseumRoomCanvas
            activeSection={activeSection}
            resetNonce={resetNonce}
            isOccluded={Boolean(openPageSection || unknownRoutePath)}
            onSelectSection={handleSelectSectionFromRoom}
            onTweenArrived={handleTweenArrived}
            onSkipToIndex={() => handleSwitchSectionFromPage('my-work')}
            onSalonModeChange={setInSalonWall}
          />
        </main>

        {/* Quiet Editorial Frosted Room Orientation Pill */}
        {!activeSection && !openPageSection && !unknownRoutePath && !inSalonWall && (
          <div className="no-print pointer-events-none fixed inset-x-0 bottom-5 z-20 hidden justify-center md:flex">
            <p className="museum-glass font-mono-index rounded-full border border-[#1C1917]/12 px-5 py-2 text-[10px] font-normal tracking-[0.15em] text-[#57534E] uppercase shadow-[0_8px_28px_rgba(28,25,23,0.06)]">
              <span className="text-[#1C1917]/35">[</span> DRAG TO ORBIT · SCROLL TO ZOOM · CLICK ANY
              EXHIBIT TO STEP INSIDE <span className="text-[#1C1917]/35">]</span>
            </p>
          </div>
        )}

        {/* Mobile Frosted 5-Item Quick-Jump Dock (only when in 3D main room) */}
        {!openPageSection && !unknownRoutePath && !inSalonWall && (
          <nav
            aria-label="Mobile exhibit quick jump"
            className="no-print museum-glass fixed inset-x-3 bottom-3 z-20 rounded-full border border-[#1C1917]/12 p-1.5 shadow-[0_8px_28px_rgba(28,25,23,0.08)] md:hidden"
          >
            <div className="page-scroll flex items-center justify-between gap-1 overflow-x-auto">
              {ROOM_EXHIBITS.map((exhibit) => {
                const isSelected = activeSection === exhibit.id;
                return (
                  <button
                    key={exhibit.id}
                    type="button"
                    onClick={() => handleSelectSectionFromRoom(exhibit.id)}
                    className={`font-mono-index flex-1 cursor-pointer rounded-full px-3 py-1.5 text-center text-[10px] tracking-[0.1em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#1C1917] font-medium text-[#FAF8F5]'
                        : 'text-[#57534E] hover:bg-[#EDE9E1]/80 hover:text-[#1C1917]'
                    }`}
                  >
                    {exhibit.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Full-Page Exhibition Route Layer */}
        <ExhibitFacetHost
          openSection={openPageSection}
          onBackToRoom={handleReturnToRoom}
          onSwitchSection={handleSwitchSectionFromPage}
        />

        {/* Lightweight Zine 404 / Unknown Route Fallback */}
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
