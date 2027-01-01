import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { SectionId } from '../../data/exhibitionData';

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
      className="route-page-canvas page-scroll fixed inset-0 z-40 flex h-[100dvh] items-center justify-center overflow-x-hidden overflow-y-auto p-4 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] pb-[max(2rem,env(safe-area-inset-bottom))] sm:p-8 sm:pt-28"
    >
      <article className="animate-modal-rise museum-card w-full max-w-xl overflow-hidden shadow-[0_16px_48px_rgba(28,25,23,0.08)]">
        <div className="flex items-center justify-between gap-2 border-b border-[#1C1917]/10 bg-[#EDE9E1]/55 px-5 py-3 font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase sm:px-6">
          <span>FAYE BAUTISTA · 404</span>
          <span className="truncate text-[#7C4A42]">{unknownPath || 'Unknown Route'}</span>
        </div>

        <div className="p-6 sm:p-11">
          <p className="font-serif text-6xl font-normal leading-none tracking-[-0.02em] text-[#7C4A42] sm:text-7xl">
            404
          </p>

          <h1 className="font-serif mt-4 text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-[#1C1917] sm:text-4xl">
            This page couldn’t be found.
          </h1>

          <p className="mt-3.5 max-w-[46ch] text-base leading-[1.78] text-[#57534E] sm:text-sm">
            The link you followed doesn’t exist or may have moved. Head back to the room or jump
            straight to My Work.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReturnToRoom}
              className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2.5 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 sm:min-h-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Room</span>
            </button>

            <button
              type="button"
              onClick={() => onJumpToSection('my-work')}
              className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/16 bg-[#FAF8F5] px-5 py-2.5 text-[10.5px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 hover:bg-[#EDE9E1]/55 sm:min-h-0"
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
