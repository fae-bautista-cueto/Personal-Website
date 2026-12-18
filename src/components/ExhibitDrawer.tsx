import { ArrowLeft, X } from 'lucide-react';
import { ROOM_EXHIBITS, type SectionId } from '../data/exhibitionData';
import { AboutMeView } from './views/AboutMeView';
import { ContactView } from './views/ContactView';
import { MyWorkView } from './views/MyWorkView';
import { SchoolView } from './views/SchoolView';
import { SidequestsView } from './views/SidequestsView';

interface ExhibitDrawerProps {
  openSection: SectionId | null;
  onBackToRoom: () => void;
}

export function ExhibitDrawer({ openSection, onBackToRoom }: ExhibitDrawerProps) {
  if (!openSection) return null;

  const meta = ROOM_EXHIBITS.find((e) => e.id === openSection);
  if (!meta) return null;

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label={`${meta.label} exhibit`}
      className="print-cv-shell fixed inset-x-0 bottom-0 z-30 flex max-h-[80dvh] flex-col border-t border-[#292824]/15 bg-[#FFFCF6] shadow-[0_-18px_48px_-18px_rgba(41,40,36,0.28)] md:inset-x-auto md:top-14 md:right-0 md:bottom-0 md:max-h-none md:w-[min(650px,54vw)] md:border-t-0 md:border-l md:shadow-[-20px_0_52px_-24px_rgba(41,40,36,0.22)]"
    >
      {/* Mobile drag-handle indicator (purely structural, subtle) */}
      <div className="no-print flex justify-center pt-2.5 md:hidden" aria-hidden="true">
        <span className="h-1 w-10 rounded-full bg-[#292824]/18" />
      </div>

      {/* Overlay Header with Back to Room action */}
      <div className="no-print flex items-center justify-between gap-4 border-b border-[#E6DCCE] bg-[#F6F1E8] px-5 py-3.5 sm:px-8">
        <button
          type="button"
          onClick={onBackToRoom}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#292824] transition-colors hover:text-[#B66D4C] whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Room</span>
        </button>

        <div className="flex items-center gap-2.5 text-xs text-[#85866D]">
          <span className="tabular-nums text-[#B66D4C]">{meta.accession}</span>
          <span aria-hidden="true">·</span>
          <span className="museum-caption text-[#292824]">{meta.label}</span>
        </div>

        <button
          type="button"
          onClick={onBackToRoom}
          aria-label="Close panel and return to room"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#292824]/15 bg-[#FFFCF6] text-[#292824] transition-colors hover:border-[#292824] hover:bg-[#292824] hover:text-[#FFFCF6] shrink-0"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Scrollable Destination Content */}
      <div className="drawer-scroll flex-1 overflow-y-auto px-5 py-7 sm:px-9 sm:py-9">
        {openSection === 'about-me' && <AboutMeView />}
        {openSection === 'my-work' && <MyWorkView />}
        {openSection === 'school' && <SchoolView />}
        {openSection === 'sidequests' && <SidequestsView />}
        {openSection === 'contact' && <ContactView />}
      </div>
    </aside>
  );
}
