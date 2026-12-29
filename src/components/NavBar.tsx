import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ROOM_EXHIBITS, type LegalPageId, type SectionId } from '../data/exhibitionData';

interface NavBarProps {
  activeSection: SectionId | null;
  hasActiveOverlay?: boolean;
  onSelectSection: (sectionId: SectionId) => void;
  onReturnHome: () => void;
  onOpenLegal?: (page: LegalPageId) => void;
}

export function NavBar({
  activeSection,
  hasActiveOverlay = false,
  onSelectSection,
  onReturnHome,
  onOpenLegal,
}: NavBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (id: SectionId) => {
    setMobileMenuOpen(false);
    onSelectSection(id);
  };

  const handleHome = () => {
    setMobileMenuOpen(false);
    onReturnHome();
  };

  const handleLegal = (page: LegalPageId) => {
    setMobileMenuOpen(false);
    onOpenLegal?.(page);
  };

  const showRoomButton = Boolean(activeSection) || hasActiveOverlay;

  return (
    <>
      <header className="no-print pointer-events-none fixed inset-x-0 top-0 z-[60] flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary navigation"
          className="museum-glass pointer-events-auto flex w-full max-w-[1140px] items-center justify-between gap-2 rounded-full border border-[#1C1917]/12 px-3.5 py-2 shadow-[0_8px_32px_rgba(28,25,23,0.06)] sm:px-5 sm:py-2.5 lg:px-6"
        >
          {/* Editorial Wordmark — Strictly FAYE BAUTISTA */}
          <button
            type="button"
            onClick={handleHome}
            className="group flex shrink-0 cursor-pointer items-baseline gap-2.5 text-left whitespace-nowrap focus:outline-none"
            aria-label="FAYE BAUTISTA — Return to Room"
          >
            <span className="font-serif text-[1.05rem] leading-none font-medium tracking-[0.12em] text-[#1C1917] uppercase transition-opacity duration-200 group-hover:opacity-65 sm:text-[1.16rem] lg:text-[1.28rem]">
              FAYE BAUTISTA
            </span>
          </button>

          {/* Desktop 5-Section Hairline Navigation */}
          <div className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {ROOM_EXHIBITS.map((exhibit) => {
              const isActive = activeSection === exhibit.id;
              return (
                <button
                  key={exhibit.id}
                  type="button"
                  onClick={() => handleSelect(exhibit.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-mono-index relative shrink-0 cursor-pointer rounded-full px-2.5 py-1.5 text-[10px] tracking-[0.11em] uppercase transition-all duration-200 whitespace-nowrap lg:px-3.5 lg:text-[10.5px] lg:tracking-[0.12em] ${
                    isActive
                      ? 'bg-[#1C1917] font-medium text-[#FAF8F5]'
                      : 'text-[#57534E] hover:bg-[#1C1917]/6 hover:text-[#1C1917]'
                  }`}
                >
                  {exhibit.label}
                </button>
              );
            })}

            {showRoomButton && (
              <button
                type="button"
                onClick={handleHome}
                className="font-mono-index ml-1 shrink-0 cursor-pointer rounded-full border border-[#1C1917]/18 bg-[#FAF8F5] px-2.5 py-1.5 text-[10px] tracking-[0.11em] text-[#1C1917] uppercase transition-colors duration-200 hover:border-[#1C1917]/40 hover:bg-[#EDE9E1] whitespace-nowrap lg:ml-1.5 lg:px-3"
                title="Return to 3D Room (Esc)"
              >
                ← Room
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:hidden">
            {showRoomButton && (
              <button
                type="button"
                onClick={handleHome}
                className="font-mono-index inline-flex min-h-[34px] cursor-pointer items-center rounded-full border border-[#1C1917]/16 bg-[#FAF8F5] px-2.5 py-1 text-[10px] tracking-[0.09em] text-[#1C1917] uppercase whitespace-nowrap sm:px-3"
              >
                ← Room
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1C1917]/14 bg-[#FAF8F5] text-[#1C1917] transition-colors hover:border-[#1C1917]/30"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Dropdown Drawer — Always layered above full-page routes (z-40) and below NavBar pill (z-[60]) */}
      {mobileMenuOpen && (
        <div
          className="no-print fixed inset-0 z-[55] bg-[#1C1917]/26 backdrop-blur-[2px] md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-rise page-scroll mx-3 mt-[calc(4.75rem+env(safe-area-inset-top))] max-h-[calc(100dvh-6rem-env(safe-area-inset-top))] overflow-y-auto rounded-[12px] border border-[#1C1917]/14 bg-[#FAF8F5] p-3 shadow-[0_18px_48px_rgba(28,25,23,0.16)]"
          >
            <div className="mb-2 flex items-center justify-between border-b border-[#1C1917]/10 px-3 pb-2 font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
              <span>FAYE BAUTISTA</span>
              <span>05 Sections</span>
            </div>
            <div className="flex flex-col gap-1">
              {ROOM_EXHIBITS.map((exhibit) => {
                const isActive = activeSection === exhibit.id;
                return (
                  <button
                    key={exhibit.id}
                    type="button"
                    onClick={() => handleSelect(exhibit.id)}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'bg-[#1C1917] text-[#FAF8F5]'
                        : 'text-[#1C1917] hover:bg-[#EDE9E1]/80'
                    }`}
                  >
                    <span className="font-mono-index shrink-0 text-[11px] tracking-[0.12em] uppercase">
                      <span
                        className={`mr-2.5 tabular-nums ${
                          isActive ? 'text-[#E8D6D1]' : 'text-[#78716C]'
                        }`}
                      >
                        {exhibit.accession}
                      </span>
                      {exhibit.label}
                    </span>
                    <span
                      className={`truncate text-right text-[11px] ${
                        isActive ? 'text-[#FAF8F5]/70' : 'text-[#78716C]'
                      }`}
                    >
                      {exhibit.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {onOpenLegal && (
              <div className="mt-2.5 flex items-center justify-between border-t border-[#1C1917]/10 px-3 pt-2.5 font-mono-index text-[10px] tracking-[0.12em] text-[#78716C] uppercase">
                <button
                  type="button"
                  onClick={() => handleLegal('privacy')}
                  className="cursor-pointer py-1 transition-colors hover:text-[#1C1917]"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => handleLegal('terms')}
                  className="cursor-pointer py-1 transition-colors hover:text-[#1C1917]"
                >
                  Terms of Use
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
