import { useState } from 'react';
import { SCHOOL_MMDC_DATA } from '../../data/exhibitionData';

type TermFilter = 'All' | 'Term 1' | 'Term 2' | 'Term 3';
const TERMS: TermFilter[] = ['All', 'Term 1', 'Term 2', 'Term 3'];

export function SchoolView() {
  const [termFilter, setTermFilter] = useState<TermFilter>('All');

  const modules =
    termFilter === 'All'
      ? SCHOOL_MMDC_DATA.modules
      : SCHOOL_MMDC_DATA.modules.filter((m) => m.term === termFilter);

  return (
    <div className="space-y-8">
      {/* MMDC Academic Header */}
      <div className="border-b border-[#E6DCCE] pb-6">
        <p className="museum-caption text-[#B66D4C]">MMDC Academic Hub</p>
        <h2 className="mt-2 font-serif text-3xl leading-tight text-[#292824]">
          {SCHOOL_MMDC_DATA.institution}
        </h2>
        <p className="mt-2 text-sm font-medium text-[#292824]/80">{SCHOOL_MMDC_DATA.program}</p>
        <p className="mt-1 text-xs text-[#85866D]">{SCHOOL_MMDC_DATA.learningModel}</p>
        <p className="mt-4 text-sm leading-relaxed text-[#292824]/80">
          {SCHOOL_MMDC_DATA.overview}
        </p>
      </div>

      {/* Scholarship & Milestone Highlights */}
      <section aria-labelledby="mmdc-milestones-heading">
        <h3 id="mmdc-milestones-heading" className="museum-caption text-[#85866D]">
          Scholarship &amp; Milestone Highlights
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {SCHOOL_MMDC_DATA.milestones.map((ms) => (
            <article key={ms.title} className="border border-[#E6DCCE] bg-[#F6F1E8] p-4">
              <p className="museum-caption text-[#B66D4C]">{ms.label}</p>
              <h4 className="mt-2 font-serif text-lg leading-snug text-[#292824]">{ms.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#292824]/75">{ms.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Term Filter & Modules */}
      <section aria-labelledby="mmdc-modules-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#E6DCCE] py-3">
          <h3 id="mmdc-modules-heading" className="museum-caption text-[#292824]">
            Terms, Modules &amp; Study Notes
          </h3>

          <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filter MMDC terms">
            {TERMS.map((term) => {
              const active = term === termFilter;
              return (
                <button
                  key={term}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTermFilter(term)}
                  className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#292824] text-[#FFFCF6]'
                      : 'text-[#292824]/70 hover:bg-[#F6F1E8] hover:text-[#292824]'
                  }`}
                >
                  {term}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {modules.map((mod) => (
            <article key={mod.code} className="border border-[#E6DCCE] bg-[#FFFCF6] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#85866D]">
                <div className="flex items-center gap-2">
                  <span className="font-medium tabular-nums text-[#B66D4C]">{mod.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{mod.term}</span>
                </div>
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

              <h4 className="mt-2 font-serif text-xl text-[#292824]">{mod.title}</h4>

              <div className="mt-3.5 space-y-2.5 border-t border-[#E6DCCE] pt-3.5 text-sm">
                <p className="text-xs text-[#292824]/75">
                  <span className="museum-caption mr-2 text-[#85866D]">Artifact</span>
                  <span className="font-medium text-[#292824]">{mod.artifact}</span>
                </p>

                <p className="leading-relaxed text-[#292824]/80">{mod.studyNote}</p>

                <p className="pt-1 font-serif text-base italic text-[#B66D4C]">
                  “{mod.takeaway}”
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
