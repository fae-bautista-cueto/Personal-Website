import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  ROOM_EXHIBITS,
  type LegalPageId,
  type SectionId,
} from '../data/exhibitionData';

interface NextRoomFooterProps {
  currentSection: SectionId;
  onSwitchSection: (sectionId: SectionId) => void;
  onBackToRoom?: () => void;
  onOpenLegal?: (page: LegalPageId) => void;
}

const ROOM_ORDER: SectionId[] = ['about-me', 'my-work', 'school', 'sidequests', 'contact'];

export function NextRoomFooter({
  currentSection,
  onSwitchSection,
  onBackToRoom,
  onOpenLegal,
}: NextRoomFooterProps) {
  const currentIdx = ROOM_ORDER.indexOf(currentSection);
  const nextSectionId =
    currentIdx >= 0 && currentIdx < ROOM_ORDER.length - 1 ? ROOM_ORDER[currentIdx + 1] : null;
  const nextMeta = nextSectionId
    ? ROOM_EXHIBITS.find((e) => e.id === nextSectionId) ?? null
    : null;
  const currentMeta = ROOM_EXHIBITS.find((e) => e.id === currentSection);

  return (
    <footer
      aria-label="Page navigation and legal links"
      className="no-print mt-16 border-t border-[#1C1917]/12 pt-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] uppercase">
          <span className="tabular-nums text-[#57534E]">
            {currentMeta?.accession ?? '01'} / 0{ROOM_ORDER.length}
          </span>
          <span aria-hidden="true" className="text-[#1C1917]/25">
            ·
          </span>
          <span className="text-[#1C1917]/80">FAYE BAUTISTA</span>
          {onOpenLegal && (
            <>
              <span aria-hidden="true" className="text-[#1C1917]/25">
                ·
              </span>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="inline-flex min-h-[44px] cursor-pointer items-center transition-colors hover:text-[#1C1917] sm:min-h-0"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true" className="text-[#1C1917]/25">
                ·
              </span>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="inline-flex min-h-[44px] cursor-pointer items-center transition-colors hover:text-[#1C1917] sm:min-h-0"
              >
                Terms
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {nextMeta ? (
            <button
              type="button"
              onClick={() => onSwitchSection(nextMeta.id)}
              className="group font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-5 py-2.5 text-[10.5px] tracking-[0.12em] text-[#1C1917] uppercase shadow-[0_2px_10px_rgba(28,25,23,0.04)] transition-all duration-200 hover:border-[#1C1917]/32 hover:shadow-[0_6px_18px_rgba(28,25,23,0.07)] sm:min-h-0"
            >
              <span className="text-[#78716C] transition-colors group-hover:text-[#1C1917]">
                Next
              </span>
              <span aria-hidden="true" className="text-[#1C1917]/25">
                /
              </span>
              <span className="font-medium">
                {nextMeta.accession} · {nextMeta.label}
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#57534E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#1C1917]"
                aria-hidden="true"
              />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onSwitchSection('about-me')}
                className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2 text-[10.5px] tracking-[0.12em] text-[#1C1917] uppercase transition-all duration-200 hover:border-[#1C1917]/32 sm:min-h-0"
              >
                <span>Back to 01 · About Me</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {onBackToRoom && (
                <button
                  type="button"
                  onClick={onBackToRoom}
                  className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity duration-200 hover:opacity-88 sm:min-h-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Return to Room</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
