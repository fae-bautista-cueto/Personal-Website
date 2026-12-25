import { ArrowLeft, RotateCcw } from 'lucide-react';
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
  /** Optional external override retained for API compatibility */
  forceExpanded?: boolean;
}

export function NavBar({
  activeSection,
  isInFullPage,
  onReturnToRoom,
  onSelectSection,
}: NavBarProps) {
  return (
    <header
      data-route={activeSection ?? 'room'}
      className="no-print museum-glass fixed inset-x-0 top-0 z-[70] border-b border-[#1C1917]/12 shadow-[0_1px_18px_rgba(28,25,23,0.04)]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-4 py-3 sm:px-7">
        {/* Left side: ROOM toggle pill + Faye Bautista wordmark */}
        <div className="flex shrink-0 items-center gap-3.5 sm:gap-5">
          <button
            type="button"
            onClick={onReturnToRoom}
            title={
              isInFullPage
                ? 'Zoom back out to 3D Museum Room (Esc)'
                : 'Reset camera to wide gallery view (Esc)'
            }
            className={`font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[10px] font-medium tracking-[0.14em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 ${
              isInFullPage
                ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5] hover:bg-[#1C1917]/88'
                : 'border-[#1C1917]/15 bg-[#EDE9E1]/80 text-[#1C1917] hover:border-[#1C1917]/32 hover:bg-[#FAF8F5]'
            }`}
          >
            {isInFullPage ? (
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            ) : (
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            )}
            <span>ROOM</span>
          </button>

          <button
            type="button"
            onClick={onReturnToRoom}
            className="group inline-flex cursor-pointer items-center text-left whitespace-nowrap shrink-0"
          >
            <span className="font-serif text-[23px] leading-none font-medium tracking-[-0.015em] text-[#1C1917] transition-opacity duration-200 group-hover:opacity-70 sm:text-[26px]">
              Faye Bautista
            </span>
          </button>
        </div>

        {/* Right side: ABOUT ME, MY WORK, SCHOOL, SIDEQUESTS, CONTACT */}
        <nav
          aria-label="Exhibition sections"
          className="page-scroll flex items-center gap-5 overflow-x-auto py-0.5 sm:gap-7"
        >
          {ROOM_EXHIBITS.map((exhibit) => {
            const isCurrent = activeSection === exhibit.id;
            return (
              <button
                key={exhibit.id}
                type="button"
                onClick={() => onSelectSection(exhibit.id)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`font-mono-index relative cursor-pointer py-1 text-[10.5px] tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 sm:text-[11px] ${
                  isCurrent
                    ? 'font-medium text-[#1C1917] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1px] after:bg-[#1C1917]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {exhibit.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
