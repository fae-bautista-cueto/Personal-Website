import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { SectionId } from '../../data/exhibitionData';
import { SquiggleAccent } from '../SquiggleAccent';

interface NotFoundViewProps {
  unknownPath: string;
  onReturnToRoom: () => void;
  onJumpToSection: (sectionId: SectionId) => void;
}

export function NotFoundView({
  unknownPath,
  onReturnToRoom,
  onJumpToSection,
}: NotFoundViewProps) {
  return (
    <div
      role="region"
      aria-label="Page not found"
      className="route-page-canvas fixed inset-0 z-50 flex items-center justify-center p-4 pt-20 sm:p-8"
    >
      <article className="animate-modal-rise w-full max-w-xl overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[7px_7px_0_#111111]">
        <div className="flex items-center justify-between gap-2 border-b-[1.5px] border-[#111111] bg-[#F6F4EF] px-5 py-2.5 font-mono-index text-[10px] font-medium tracking-[0.14em] uppercase">
          <span className="font-bold text-[#C81D25]">ISSUE 01 · ERROR 404</span>
          <span className="truncate text-[#42403C]">{unknownPath || 'UNKNOWN ROUTE'}</span>
        </div>

        <div className="p-7 sm:p-10">
          <p className="font-mono-index text-6xl font-bold leading-none tracking-[-0.05em] text-[#111111] sm:text-7xl">
            404
          </p>
          <SquiggleAccent variant="underline" color="#C81D25" className="mt-1 h-3 w-28" />

          <h1 className="mt-5 font-serif text-4xl leading-[0.98] tracking-[-0.035em] text-[#111111] sm:text-5xl">
            This page isn’t in the booklet.
          </h1>

          <p className="mt-3.5 max-w-[46ch] text-sm leading-[1.75] text-[#42403C]">
            The exhibit or route you followed doesn’t exist in this issue—or it may have moved to
            another room in the archive.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReturnToRoom}
              className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#C81D25] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#C81D25]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Museum Room</span>
            </button>

            <button
              type="button"
              onClick={() => onJumpToSection('my-work')}
              className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-2.5 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
            >
              <span>Skip to My Work</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
