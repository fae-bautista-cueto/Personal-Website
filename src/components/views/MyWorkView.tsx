import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { WORK_CASE_STUDIES, WORK_TAGS, type WorkTag } from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';

interface MyWorkViewProps {
  onBackToRoom: () => void;
  isExiting: boolean;
}

export function MyWorkView({ onBackToRoom, isExiting }: MyWorkViewProps) {
  const [activeTag, setActiveTag] = useState<WorkTag>('All');
  const [selectedId, setSelectedId] = useState<string>(WORK_CASE_STUDIES[0].id);

  const filtered =
    activeTag === 'All'
      ? WORK_CASE_STUDIES
      : WORK_CASE_STUDIES.filter((item) => item.tags.includes(activeTag));

  const currentIdx = Math.max(
    0,
    filtered.findIndex((item) => item.id === selectedId),
  );
  const currentStudy = filtered[currentIdx] ?? filtered[0] ?? WORK_CASE_STUDIES[0];

  const handleTagChange = (tag: WorkTag) => {
    setActiveTag(tag);
    const nextList =
      tag === 'All'
        ? WORK_CASE_STUDIES
        : WORK_CASE_STUDIES.filter((item) => item.tags.includes(tag));
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const stepStudy = (delta: -1 | 1) => {
    if (filtered.length <= 1) return;
    const next = (currentIdx + delta + filtered.length) % filtered.length;
    setSelectedId(filtered[next].id);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="My Work — Curated Split Exhibition Stage"
      onClick={onBackToRoom}
      className={`fixed inset-x-0 top-14 bottom-0 z-30 flex items-stretch justify-center bg-[#292824]/28 p-3 transition-opacity duration-200 sm:p-5 lg:p-7 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Split Exhibition Stage Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-[1320px] flex-col gap-3 lg:flex-row lg:gap-4"
      >
        {/* LEFT PANE: Compact Case-Study Selector & Filter Rail */}
        <aside
          className={`flex shrink-0 flex-col border border-[#292824]/16 bg-[#F6F1E8] shadow-[0_20px_54px_-24px_rgba(41,40,36,0.3)] transition-all duration-200 lg:w-[330px] xl:w-[360px] ${
            isExiting ? '-translate-x-4 opacity-0' : 'animate-facet-split-left'
          }`}
        >
          {/* Rail Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[#E6DCCE] px-5 py-3.5">
            <button
              type="button"
              onClick={onBackToRoom}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#292824] transition-colors hover:text-[#B66D4C] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Room</span>
            </button>
            <span className="museum-caption text-[#B66D4C]">02 · My Work</span>
          </div>

          {/* Compact Filter Tabs */}
          <div className="border-b border-[#E6DCCE] px-4 py-3">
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
                    onClick={() => handleTagChange(tag)}
                    className={`cursor-pointer px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#292824] text-[#FFFCF6]'
                        : 'text-[#292824]/70 hover:bg-[#FFFCF6] hover:text-[#292824]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selector List (Horizontal compact rail on mobile, vertical catalog on desktop) */}
          <div className="drawer-scroll flex gap-2 overflow-x-auto p-3 lg:flex-1 lg:flex-col lg:gap-2 lg:overflow-x-hidden lg:overflow-y-auto lg:p-4">
            {filtered.map((study) => {
              const active = study.id === currentStudy.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setSelectedId(study.id)}
                  className={`flex min-w-[220px] cursor-pointer flex-col border p-3.5 text-left transition-colors lg:min-w-0 lg:w-full ${
                    active
                      ? 'border-[#292824] bg-[#292824] text-[#FFFCF6]'
                      : 'border-[#E6DCCE] bg-[#FFFCF6] text-[#292824] hover:border-[#B66D4C]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className={`font-medium tabular-nums ${
                        active ? 'text-[#D99573]' : 'text-[#B66D4C]'
                      }`}
                    >
                      {study.accession}
                    </span>
                    <span className={active ? 'text-[#FFFCF6]/65' : 'text-[#85866D]'}>
                      {study.year}
                    </span>
                  </div>
                  <p className="mt-1.5 font-serif text-base leading-snug">{study.title}</p>
                  <p
                    className={`mt-1 text-[11px] ${
                      active ? 'text-[#FFFCF6]/70' : 'text-[#292824]/60'
                    }`}
                  >
                    {study.client}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* RIGHT PANE: Wide Editorial Case-Study Exhibition Canvas */}
        <section
          aria-label={currentStudy.title}
          className={`flex min-h-0 flex-1 flex-col overflow-hidden border border-[#292824]/16 bg-[#FFFCF6] shadow-[0_28px_72px_-26px_rgba(41,40,36,0.34)] transition-all duration-200 ${
            isExiting ? 'translate-x-4 opacity-0' : 'animate-facet-split-right'
          }`}
        >
          <div className="drawer-scroll flex-1 overflow-y-auto p-6 sm:p-9 lg:p-10">
            {/* Curatorial Heading */}
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E6DCCE] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#85866D]">
                  <span className="museum-caption text-[#B66D4C]">{currentStudy.accession}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStudy.client}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{currentStudy.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStudy.tags.join(' / ')}</span>
                </div>
                <h2 className="mt-2 font-serif text-3xl leading-tight text-[#292824] sm:text-4xl">
                  {currentStudy.title}
                </h2>
              </div>
              <p className="text-xs font-medium text-[#292824]/65">{currentStudy.role}</p>
            </div>

            {/* Wide Framed Visual Artifact */}
            <div className="mt-7 overflow-hidden border border-[#E6DCCE] bg-[#EAE0D0]">
              <div className="aspect-[16/9] max-h-[340px] w-full overflow-hidden">
                <ExhibitImage
                  src={currentStudy.image}
                  alt={currentStudy.imageAlt}
                  title={currentStudy.title}
                  caption={currentStudy.accession}
                />
              </div>
            </div>

            {/* Structured Problem / System / Outcome Tri-Column Architecture */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E6DCCE] py-7 md:grid-cols-3 md:gap-8">
              <div>
                <p className="museum-caption text-[#85866D]">01. Problem</p>
                <p className="mt-3 text-sm leading-[1.78] text-[#292824]/82">
                  {currentStudy.problem}
                </p>
              </div>

              <div className="border-t border-[#E6DCCE] pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-7">
                <p className="museum-caption text-[#B66D4C]">02. System</p>
                <p className="mt-3 text-sm leading-[1.78] text-[#292824]/88">
                  {currentStudy.system}
                </p>
              </div>

              <div className="border-t border-[#E6DCCE] pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-7">
                <p className="museum-caption text-[#292824]">03. Outcome</p>
                <p className="mt-3 text-sm leading-[1.78] text-[#292824]">
                  {currentStudy.outcome}
                </p>
              </div>
            </div>

            {/* Artifacts Delivered */}
            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm">
              <span className="museum-caption text-[#85866D]">Deliverables</span>
              <span className="text-[#292824]/85">{currentStudy.artifacts.join('  ·  ')}</span>
            </div>
          </div>

          {/* Prev / Next Exhibit Stepping Footer */}
          <div className="flex items-center justify-between gap-4 border-t border-[#E6DCCE] bg-[#F6F1E8] px-6 py-3.5 sm:px-9">
            <span className="text-xs font-medium tabular-nums text-[#85866D]">
              Exhibit 0{currentIdx + 1} / 0{filtered.length}
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepStudy(-1)}
                disabled={filtered.length <= 1}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#292824]/20 bg-[#FFFCF6] px-3.5 py-2 text-xs font-medium text-[#292824] transition-colors hover:border-[#292824] hover:bg-[#292824] hover:text-[#FFFCF6] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => stepStudy(1)}
                disabled={filtered.length <= 1}
                className="inline-flex cursor-pointer items-center gap-1.5 bg-[#292824] px-3.5 py-2 text-xs font-medium text-[#FFFCF6] transition-colors hover:bg-[#B66D4C] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <span>Next Study</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
