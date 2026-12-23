import { useCallback, useEffect, useState } from 'react';
import { ROOM_EXHIBITS, type SectionId } from './data/exhibitionData';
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

export default function App() {
  const initialRoute = readRouteFromLocation();
  const [activeSection, setActiveSection] = useState<SectionId | null>(initialRoute.section);
  const [openPageSection, setOpenPageSection] = useState<SectionId | null>(initialRoute.section);
  const [unknownRoutePath, setUnknownRoutePath] = useState<string | null>(initialRoute.unknownPath);
  const [resetNonce, setResetNonce] = useState(0);

  // Triggered when clicking a 3D exhibit in the room or the room's quick-jump chips:
  // zooms the 3D camera smoothly into the exhibit, then transitions into the full-page view.
  const handleSelectSectionFromRoom = useCallback((sectionId: SectionId) => {
    setUnknownRoutePath(null);
    setOpenPageSection(null);
    setActiveSection(sectionId);
    setResetNonce((n) => n + 1);
    writeSectionHash(sectionId);
  }, []);

  // Triggered from the unified NavBar while already inside a full-page route (or skip-to-index):
  // switches directly to the target full-page route and keeps the underlying 3D camera synced.
  const handleSwitchSectionFromPage = useCallback((sectionId: SectionId) => {
    setUnknownRoutePath(null);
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
      if (e.key === 'Escape') {
        handleReturnToRoom();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleReturnToRoom]);

  return (
    <div
      data-route="room"
      className="relative h-[100dvh] w-full overflow-hidden bg-[#F6F4EF] text-[#111111]"
    >
      {/* Unified Hover-Revealed Floating NavBar (shared across 3D room & all 5 full-page views) */}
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
          onSelectSection={handleSelectSectionFromRoom}
          onTweenArrived={handleTweenArrived}
          onSkipToIndex={() => handleSwitchSectionFromPage('my-work')}
        />
      </main>

      {/* Sharp Zine-Stamp Room Orientation Hint */}
      {!activeSection && !openPageSection && !unknownRoutePath && (
        <div className="no-print pointer-events-none fixed inset-x-0 bottom-5 z-20 hidden justify-center md:flex">
          <p className="font-mono-index rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-1.5 text-[10px] font-medium tracking-[0.12em] text-[#111111] uppercase shadow-[3px_3px_0_#111111]">
            [ DRAG TO ORBIT · SCROLL TO ZOOM · CLICK ANY EXHIBIT TO STEP INSIDE ]
          </p>
        </div>
      )}

      {/* Mobile Sharp Zine 5-Item Quick-Jump Bar (only when in 3D room) */}
      {!openPageSection && !unknownRoutePath && (
        <nav
          aria-label="Mobile exhibit quick jump"
          className="no-print fixed inset-x-3 bottom-3 z-20 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] p-1.5 shadow-[4px_4px_0_#111111] md:hidden"
        >
          <div className="page-scroll flex items-center justify-between gap-1 overflow-x-auto">
            {ROOM_EXHIBITS.map((exhibit) => {
              const isSelected = activeSection === exhibit.id;
              return (
                <button
                  key={exhibit.id}
                  type="button"
                  onClick={() => handleSelectSectionFromRoom(exhibit.id)}
                  className={`font-mono-index flex-1 cursor-pointer rounded-[2px] px-2.5 py-2 text-center text-[10px] font-medium tracking-[0.04em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#111111] text-[#FFFFFF]'
                      : 'text-[#111111] hover:bg-[#FFFFFF]'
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
  );
}
