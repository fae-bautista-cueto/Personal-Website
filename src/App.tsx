import { useCallback, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ROOM_EXHIBITS, type SectionId } from './data/exhibitionData';
import { ExhibitDrawer } from './components/ExhibitDrawer';
import { MuseumRoomCanvas } from './components/MuseumRoomCanvas';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [openPanelSection, setOpenPanelSection] = useState<SectionId | null>(null);
  const [resetNonce, setResetNonce] = useState(0);

  const handleSelectSection = useCallback((sectionId: SectionId) => {
    setOpenPanelSection((prev) => (prev === sectionId ? prev : null));
    setActiveSection(sectionId);
    setResetNonce((n) => n + 1);
  }, []);

  const handleReturnToRoom = useCallback(() => {
    setOpenPanelSection(null);
    setActiveSection(null);
    setResetNonce((n) => n + 1);
  }, []);

  const handleTweenArrived = useCallback((sectionId: SectionId | null) => {
    setOpenPanelSection(sectionId);
  }, []);

  // Escape key always returns smoothly to the wide establishing gallery view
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#F6F1E8] text-[#292824]">
      {/* Minimal 3-Zone Top Chrome */}
      <header className="no-print fixed inset-x-0 top-0 z-40 h-14 border-b border-[#E6DCCE] bg-[#F6F1E8]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-7">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={handleReturnToRoom}
            className="cursor-pointer font-serif text-xl tracking-tight text-[#292824] transition-colors hover:text-[#B66D4C] whitespace-nowrap shrink-0"
          >
            Faye Bautista
          </button>

          {/* Zone 2: Compact 5-item quick-jump strip (desktop keyboard/accessibility fallback) */}
          <nav
            aria-label="Gallery exhibits"
            className="hidden items-center gap-6 md:flex"
          >
            {ROOM_EXHIBITS.map((exhibit) => {
              const isSelected = activeSection === exhibit.id;
              return (
                <button
                  key={exhibit.id}
                  type="button"
                  onClick={() => handleSelectSection(exhibit.id)}
                  className={`relative cursor-pointer py-1 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'text-[#292824]'
                      : 'text-[#292824]/65 hover:text-[#292824]'
                  }`}
                >
                  {exhibit.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#B66D4C] transition-transform duration-200 origin-left ${
                      isSelected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Subtle Room / reset-camera control */}
          <button
            type="button"
            onClick={handleReturnToRoom}
            title="Return to wide gallery view (Esc)"
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#292824]/20 bg-[#FFFCF6] px-3.5 py-1.5 text-xs font-medium text-[#292824] transition-colors hover:border-[#B66D4C] hover:text-[#B66D4C] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Room</span>
          </button>
        </div>
      </header>

      {/* Full-Viewport 100dvh 3D Interactive Museum Room */}
      <main className="no-print h-full w-full pt-14">
        <MuseumRoomCanvas
          activeSection={activeSection}
          resetNonce={resetNonce}
          onSelectSection={handleSelectSection}
          onTweenArrived={handleTweenArrived}
        />
      </main>

      {/* Quiet Desktop Room Orientation Hint (only when exploring the wide room) */}
      {!activeSection && (
        <div className="no-print pointer-events-none fixed inset-x-0 bottom-5 z-20 hidden justify-center md:flex">
          <p className="border border-[#292824]/12 bg-[#FFFCF6] px-4 py-1.5 text-[11px] tracking-wide text-[#292824]/70">
            Drag to orbit · Scroll to zoom · Click any exhibit to step closer
          </p>
        </div>
      )}

      {/* Mobile Compact 5-Item Quick-Jump Strip (bottom edge, only when drawer closed) */}
      {!openPanelSection && (
        <nav
          aria-label="Mobile exhibit quick jump"
          className="no-print fixed inset-x-0 bottom-0 z-20 border-t border-[#E6DCCE] bg-[#F6F1E8] px-2 py-2 md:hidden"
        >
          <div className="flex items-center justify-between gap-1 overflow-x-auto">
            {ROOM_EXHIBITS.map((exhibit) => {
              const isSelected = activeSection === exhibit.id;
              return (
                <button
                  key={exhibit.id}
                  type="button"
                  onClick={() => handleSelectSection(exhibit.id)}
                  className={`flex-1 cursor-pointer px-2 py-2 text-center text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#292824] text-[#FFFCF6]'
                      : 'text-[#292824]/75 hover:text-[#292824]'
                  }`}
                >
                  {exhibit.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Focused Slide-Over (Desktop) / Bottom Sheet (Mobile) Destination Panel */}
      <ExhibitDrawer openSection={openPanelSection} onBackToRoom={handleReturnToRoom} />
    </div>
  );
}
