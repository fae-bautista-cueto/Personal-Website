import { useState } from 'react';
import { WORK_CASE_STUDIES, WORK_TAGS, type WorkTag } from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';

export function MyWorkView() {
  const [activeTag, setActiveTag] = useState<WorkTag>('All');

  const filtered =
    activeTag === 'All'
      ? WORK_CASE_STUDIES
      : WORK_CASE_STUDIES.filter((item) => item.tags.includes(activeTag));

  return (
    <div className="space-y-8">
      <div>
        <p className="museum-caption text-[#B66D4C]">Selected Case Studies</p>
        <h2 className="mt-2 font-serif text-3xl leading-tight text-[#292824]">
          Problems untangled into working systems.
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#292824]/70">
          Filter by discipline to inspect the underlying problem, system built, and grounded
          outcome for each project.
        </p>
      </div>

      {/* Interactive Tag Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#E6DCCE] py-3">
        <div
          className="flex flex-wrap gap-1"
          role="tablist"
          aria-label="Filter case studies by discipline"
        >
          {WORK_TAGS.map((tag) => {
            const selected = tag === activeTag;
            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTag(tag)}
                className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selected
                    ? 'bg-[#292824] text-[#FFFCF6]'
                    : 'text-[#292824]/70 hover:bg-[#F6F1E8] hover:text-[#292824]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <span className="text-xs tabular-nums text-[#85866D]">
          0{filtered.length} {filtered.length === 1 ? 'study' : 'studies'}
        </span>
      </div>

      {/* Structured Problem / System / Outcome Cards */}
      <div className="space-y-8">
        {filtered.map((study) => (
          <article
            key={study.id}
            className="border border-[#E6DCCE] bg-[#F6F1E8]/65"
          >
            {/* Visual Plate */}
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E6DCCE] bg-[#EAE0D0]">
              <ExhibitImage
                src={study.image}
                alt={study.imageAlt}
                title={study.title}
                caption={study.accession}
              />
            </div>

            <div className="p-6">
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#85866D]">
                <span className="museum-caption text-[#B66D4C]">{study.accession}</span>
                <span aria-hidden="true">·</span>
                <span>{study.client}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{study.year}</span>
                <span aria-hidden="true">·</span>
                <span>{study.tags.join(' / ')}</span>
              </div>

              <h3 className="mt-2.5 font-serif text-2xl leading-snug text-[#292824]">
                {study.title}
              </h3>
              <p className="mt-1 text-xs text-[#292824]/60">{study.role}</p>

              {/* Problem / System / Outcome Structured Grid */}
              <dl className="mt-5 divide-y divide-[#292824]/10 border-t border-[#292824]/10 text-sm">
                <div className="py-3.5">
                  <dt className="museum-caption text-[#85866D]">Problem</dt>
                  <dd className="mt-1.5 leading-relaxed text-[#292824]/80">{study.problem}</dd>
                </div>

                <div className="py-3.5">
                  <dt className="museum-caption text-[#B66D4C]">System</dt>
                  <dd className="mt-1.5 leading-relaxed text-[#292824]/85">{study.system}</dd>
                </div>

                <div className="py-3.5">
                  <dt className="museum-caption text-[#292824]">Outcome</dt>
                  <dd className="mt-1.5 leading-relaxed text-[#292824]">{study.outcome}</dd>
                </div>
              </dl>

              <div className="mt-2 border-t border-[#292824]/10 pt-3.5 text-xs text-[#292824]/65">
                <span className="font-medium text-[#292824]">Artifacts: </span>
                <span>{study.artifacts.join('  ·  ')}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
