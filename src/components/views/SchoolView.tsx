import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SCHOOL_MMDC_DATA } from '../../data/exhibitionData';

interface SchoolViewProps {
  onBackToRoom: () => void;
  isExiting: boolean;
}

type TermTab = 'All' | 'Term 1' | 'Term 2' | 'Term 3';

const BINDER_TABS: { id: TermTab; label: string; shortNote: string }[] = [
  { id: 'All', label: 'All Terms', shortNote: 'Full Index' },
  { id: 'Term 1', label: 'Term 1', shortNote: 'Foundations' },
  { id: 'Term 2', label: 'Term 2', shortNote: 'Systems' },
  { id: 'Term 3', label: 'Term 3', shortNote: 'Current Studio' },
];

export function SchoolView({ onBackToRoom, isExiting }: SchoolViewProps) {
  const [activeTab, setActiveTab] = useState<TermTab>('All');

  const modules =
    activeTab === 'All'
      ? SCHOOL_MMDC_DATA.modules
      : SCHOOL_MMDC_DATA.modules.filter((m) => m.term === activeTab);

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="School — MMDC Study Binder"
      onClick={onBackToRoom}
      className={`fixed inset-x-0 top-14 bottom-0 z-30 flex items-center justify-center bg-[#292824]/26 p-3 transition-opacity duration-200 sm:p-6 md:p-8 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* MMDC Architectural Study Binder Shell */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-full w-full max-w-[1060px] flex-col transition-all duration-200 ${
          isExiting ? 'translate-y-4 scale-[0.98] opacity-0' : 'animate-facet-binder'
        }`}
      >
        {/* Physical Top Binder Index Tabs Row */}
        <div className="flex items-end justify-between gap-3 px-1">
          <div
            className="flex items-end gap-1 overflow-x-auto"
            role="tablist"
            aria-label="MMDC academic term tabs"
          >
            {BINDER_TABS.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer border-t border-x px-4 py-2.5 text-left transition-all whitespace-nowrap shrink-0 ${
                    selected
                      ? 'z-10 -mb-[1px] border-[#292824]/20 bg-[#FFFCF6] text-[#292824]'
                      : 'border-[#292824]/12 bg-[#E6DCCE] text-[#292824]/70 hover:bg-[#EFE7DA] hover:text-[#292824]'
                  }`}
                >
                  <span className="block text-xs font-medium">{tab.label}</span>
                  <span className="hidden text-[10px] tracking-wide text-[#85866D] sm:block">
                    {tab.shortNote}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onBackToRoom}
            className="mb-1.5 inline-flex cursor-pointer items-center gap-2 border border-[#292824]/20 bg-[#FFFCF6] px-3.5 py-2 text-xs font-medium text-[#292824] transition-colors hover:border-[#292824] hover:bg-[#292824] hover:text-[#FFFCF6] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Room</span>
          </button>
        </div>

        {/* Main Binder Folio Body */}
        <div className="flex min-h-0 flex-1 overflow-hidden border border-[#292824]/20 bg-[#FFFCF6] shadow-[0_30px_76px_-26px_rgba(41,40,36,0.36)]">
          {/* Subtle Architectural Binder Spine Margin (desktop) */}
          <div
            aria-hidden="true"
            className="hidden w-12 shrink-0 flex-col items-center justify-around border-r border-[#E6DCCE] bg-[#F6F1E8] py-12 md:flex"
          >
            {[0, 1, 2].map((hole) => (
              <span
                key={hole}
                className="h-3.5 w-3.5 rounded-full border border-[#292824]/20 bg-[#E6DCCE]/60"
              />
            ))}
          </div>

          {/* Scrollable Binder Page */}
          <div className="drawer-scroll flex-1 overflow-y-auto px-6 py-7 sm:px-10 sm:py-9">
            {/* MMDC Dossier Masthead */}
            <header className="flex flex-col justify-between gap-5 border-b border-[#E6DCCE] pb-6 md:flex-row md:items-end">
              <div>
                <p className="museum-caption text-[#B66D4C]">03 · Academic Study Dossier</p>
                <h2 className="mt-2 font-serif text-3xl leading-tight text-[#292824] sm:text-4xl">
                  {SCHOOL_MMDC_DATA.institution}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[#292824]/80">
                  {SCHOOL_MMDC_DATA.program}
                </p>
              </div>
              <div className="max-w-xs text-xs leading-relaxed text-[#85866D] md:text-right">
                <p className="font-medium text-[#292824]/75">PPC Studio Model</p>
                <p className="mt-0.5">{SCHOOL_MMDC_DATA.learningModel}</p>
              </div>
            </header>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#292824]/80">
              {SCHOOL_MMDC_DATA.overview}
            </p>

            {/* Compact Scholarship & Milestone Callouts */}
            <section
              aria-label="Milestones and scholarship highlights"
              className="mt-7 grid grid-cols-1 divide-y divide-[#E6DCCE] border border-[#E6DCCE] bg-[#F6F1E8] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {SCHOOL_MMDC_DATA.milestones.map((ms) => (
                <div key={ms.title} className="p-4 sm:p-5">
                  <p className="museum-caption text-[#B66D4C]">{ms.label}</p>
                  <p className="mt-1.5 font-serif text-lg leading-snug text-[#292824]">
                    {ms.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#292824]/70">{ms.detail}</p>
                </div>
              ))}
            </section>

            {/* Module & Artifact Cards Grid */}
            <section aria-label="Coursework modules" className="mt-8">
              <div className="mb-4 flex items-center justify-between text-xs text-[#85866D]">
                <span className="museum-caption text-[#292824]">
                  {activeTab === 'All' ? 'All Recorded Modules' : `${activeTab} Coursework`}
                </span>
                <span className="tabular-nums">
                  0{modules.length} {modules.length === 1 ? 'module' : 'modules'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {modules.map((mod) => (
                  <article
                    key={mod.code}
                    className="flex flex-col justify-between border border-[#E6DCCE] bg-[#FFFCF6] p-5 transition-colors hover:border-[#B66D4C]/65"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium tabular-nums text-[#B66D4C]">
                          {mod.code} · {mod.term}
                        </span>
                        <span
                          className={
                            mod.status === 'In Progress'
                              ? 'font-medium text-[#B66D4C]'
                              : 'text-[#85866D]'
                          }
                        >
                          {mod.status}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-xl leading-snug text-[#292824]">
                        {mod.title}
                      </h3>

                      <div className="mt-3.5 border-y border-[#E6DCCE] bg-[#F6F1E8]/70 px-3.5 py-2.5 text-xs">
                        <span className="museum-caption mr-2 text-[#85866D]">Artifact</span>
                        <span className="font-medium text-[#292824]">{mod.artifact}</span>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-[#292824]/80">
                        {mod.studyNote}
                      </p>
                    </div>

                    <p className="mt-4 border-t border-[#E6DCCE]/70 pt-3 font-serif text-base italic text-[#B66D4C]">
                      “{mod.takeaway}”
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
