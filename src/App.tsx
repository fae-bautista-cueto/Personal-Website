import { useCallback, useEffect, useState } from 'react';
import { ROOM_EXHIBITS, type SectionId } from './data/exhibitionData';
import { ExhibitFacetHost } from './components/ExhibitFacetHost';
import { MuseumRoomCanvas } from './components/MuseumRoomCanvas';
import { NavBar } from './components/NavBar';

const VALID_SECTIONS = new Set<SectionId>(ROOM_EXHIBITS.map((e) => e.id));

function readSectionFromHash(): SectionId | null {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const topSegment = raw.split('/')[0] as SectionId;
  return VALID_SECTIONS.has(topSegment) ? topSegment : null;
}

function writeSectionHash(sectionId: SectionId | null) {
  const targetHash = sectionId ? `#/${sectionId}` : '';
  if (sectionId && window.location.hash.startsWith(`${targetHash}/`)) {
    return;
  }
  if (window.location.hash === targetHash) return;
  if (targetHash) {
    window.history.replaceState(null, '', targetHash);
  } else {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

export default function App() {
  const initialHashSection = typeof window !== 'undefined' ? readSectionFromHash() : null;
  const [activeSection, setActiveSection] = useState<SectionId | null>(initialHashSection);
  const [openPageSection, setOpenPageSection] = useState<SectionId | null>(initialHashSection);
  const [resetNonce, setResetNonce] = useState(0);

  // Triggered when clicking a 3D exhibit in the room or the room's quick-jump chips:
  // zooms the 3D camera smoothly into the exhibit, then transitions into the full-page view.
  const handleSelectSectionFromRoom = useCallback((sectionId: SectionId) => {
    setOpenPageSection(null);
    setActiveSection(sectionId);
    setResetNonce((n) => n + 1);
    writeSectionHash(sectionId);
  }, []);

  // Triggered from the unified NavBar while already inside a full-page route:
  // switches directly to the target full-page route and keeps the underlying 3D camera synced.
  const handleSwitchSectionFromPage = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);
    setOpenPageSection(sectionId);
    setResetNonce((n) => n + 1);
    writeSectionHash(sectionId);
  }, []);

  const handleNavSelectSection = useCallback(
    (sectionId: SectionId) => {
      if (openPageSection) {
        handleSwitchSectionFromPage(sectionId);
      } else {
        handleSelectSectionFromRoom(sectionId);
      }
    },
    [openPageSection, handleSwitchSectionFromPage, handleSelectSectionFromRoom],
  );

  // Returns smoothly to the 100dvh 3D museum room with camera zoom-out
  const handleReturnToRoom = useCallback(() => {
    setOpenPageSection(null);
    setActiveSection(null);
    setResetNonce((n) => n + 1);
    writeSectionHash(null);
  }, []);

  const handleTweenArrived = useCallback((sectionId: SectionId | null) => {
    setOpenPageSection(sectionId);
  }, []);

  // Keep browser hash navigation synced
  useEffect(() => {
    const onHashChange = () => {
      const next = readSectionFromHash();
      setActiveSection(next);
      setOpenPageSection(next);
      setResetNonce((n) => n + 1);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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
      className="relative h-[100dvh] w-full overflow-hidden bg-[#FFFCF8] text-[#1E1C1A]"
    >
      {/* Unified Hover-Revealed Floating NavBar (shared across 3D room & all 5 full-page views) */}
      <NavBar
        activeSection={openPageSection ?? activeSection}
        isInFullPage={Boolean(openPageSection)}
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
        />
      </main>

      {/* Quiet Editorial Room Orientation Hint */}
      {!activeSection && !openPageSection && (
        <div className="no-print pointer-events-none fixed inset-x-0 bottom-5 z-20 hidden justify-center md:flex">
          <p className="font-mono-index rounded-full border border-[#1E1C1A]/10 bg-[#FFFCF8]/95 px-5 py-2 text-[10px] font-medium tracking-[0.1em] text-[#524B47] uppercase shadow-[0_12px_28px_-16px_rgba(30,28,26,0.2)]">
            [ Drag to orbit · Scroll to zoom · Click any exhibit to step inside ]
          </p>
        </div>
      )}

      {/* Mobile Curved Floating 5-Item Quick-Jump Bar (only when in 3D room) */}
      {!openPageSection && (
        <nav
          aria-label="Mobile exhibit quick jump"
          className="no-print fixed inset-x-3 bottom-3 z-20 rounded-full border border-[#1E1C1A]/10 bg-[#FFFCF8]/95 p-1.5 shadow-[0_16px_36px_-18px_rgba(30,28,26,0.24)] md:hidden"
        >
          <div className="page-scroll flex items-center justify-between gap-1 overflow-x-auto">
            {ROOM_EXHIBITS.map((exhibit) => {
              const isSelected = activeSection === exhibit.id;
              return (
                <button
                  key={exhibit.id}
                  type="button"
                  onClick={() => handleSelectSectionFromRoom(exhibit.id)}
                  className={`flex-1 cursor-pointer rounded-full px-3 py-2 text-center text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#1E1C1A] text-[#FFFCF8]'
                      : 'text-[#524B47] hover:bg-[#F9D8E4]/55 hover:text-[#1E1C1A]'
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
    </div>
  );
}
