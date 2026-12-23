import { ArrowRight, RotateCcw } from 'lucide-react';
import { ROOM_EXHIBITS, type SectionId } from '../data/exhibitionData';

interface NextRoomFooterProps {
  currentSection: SectionId;
  onSwitchSection: (sectionId: SectionId) => void;
  onBackToRoom?: () => void;
}

const ROOM_ORDER: SectionId[] = ['about-me', 'my-work', 'school', 'sidequests', 'contact'];

export function NextRoomFooter({
  currentSection,
  onSwitchSection,
  onBackToRoom,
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
      aria-label="Next room booklet navigation"
      className="no-print mt-14 border-t-[1.5px] border-[#111111] pt-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 font-mono-index text-[10.5px] tracking-[0.12em] text-[#42403C] uppercase">
          <span className="font-bold tabular-nums text-[#111111]">
            FOLIO {currentMeta?.accession ?? '01'} / 0{ROOM_ORDER.length}
          </span>
          <span aria-hidden="true" className="text-[#111111]/30">
            ·
          </span>
          <span>FAYE BAUTISTA ARCHIVE</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {nextMeta ? (
            <button
              type="button"
              onClick={() => onSwitchSection(nextMeta.id)}
              className="group font-mono-index inline-flex cursor-pointer items-center gap-2.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-4 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase shadow-[3px_3px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF] hover:shadow-[4px_4px_0_#C81D25]"
            >
              <span className="text-[#C81D25] group-hover:text-[#F6F4EF]">Next Room</span>
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
              <span>
                {nextMeta.accession} · {nextMeta.label}
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onSwitchSection('about-me')}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-4 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase shadow-[3px_3px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF]"
              >
                <span>Back to 01 · About Me</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {onBackToRoom && (
                <button
                  type="button"
                  onClick={onBackToRoom}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2 text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#E02B7A] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E02B7A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Return to 3D Room</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
