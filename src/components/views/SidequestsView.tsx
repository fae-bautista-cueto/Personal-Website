import { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  SIDEQUEST_CATEGORIES,
  SIDEQUEST_ENTRIES,
  type SidequestCategory,
  type SidequestEntry,
} from '../../data/exhibitionData';

export function SidequestsView() {
  const [category, setCategory] = useState<SidequestCategory>('All');
  const [selectedEntry, setSelectedEntry] = useState<SidequestEntry | null>(null);

  const filtered =
    category === 'All'
      ? SIDEQUEST_ENTRIES
      : SIDEQUEST_ENTRIES.filter((entry) => entry.category === category);

  // Clean Reader View when an item is opened
  if (selectedEntry) {
    const isPoetry = selectedEntry.category === 'Poetry';
    return (
      <div className="space-y-7">
        <button
          type="button"
          onClick={() => setSelectedEntry(null)}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#292824]/75 transition-colors hover:text-[#B66D4C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Sidequests Archive</span>
        </button>

        <article className="border-t border-[#E6DCCE] pt-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#85866D]">
            <span className="museum-caption text-[#B66D4C]">{selectedEntry.category}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedEntry.medium}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{selectedEntry.year}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedEntry.readTime}</span>
          </div>

          <h2 className="mt-3 font-serif text-3xl leading-tight text-[#292824] sm:text-4xl">
            {selectedEntry.title}
          </h2>

          <p className="mt-3 text-sm italic text-[#292824]/65">{selectedEntry.excerpt}</p>

          <div
            className={`mt-8 border-t border-[#E6DCCE] pt-7 ${
              isPoetry ? 'space-y-6' : 'space-y-5'
            }`}
          >
            {selectedEntry.body.map((block, idx) =>
              isPoetry ? (
                <p
                  key={idx}
                  className="whitespace-pre-line font-serif text-lg leading-[1.85] italic text-[#292824]/90"
                >
                  {block}
                </p>
              ) : (
                <p
                  key={idx}
                  className={`text-[15px] leading-[1.85] text-[#292824]/85 ${
                    idx === 0 ? 'editorial-dropcap' : ''
                  }`}
                >
                  {block}
                </p>
              ),
            )}
          </div>

          {selectedEntry.footnote && (
            <p className="mt-9 border-t border-[#E6DCCE] pt-4 text-xs italic text-[#85866D]">
              Note: {selectedEntry.footnote}
            </p>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="museum-caption text-[#B66D4C]">Cabinet of Curiosities</p>
        <h2 className="mt-2 font-serif text-3xl leading-tight text-[#292824]">
          Personal builds, prose, and poetry.
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#292824]/70">
          Quiet experiments, studio essays, and verses collected outside client work. Select any
          piece to open the reader.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#E6DCCE] py-3">
        <div
          className="flex flex-wrap gap-1"
          role="tablist"
          aria-label="Filter sidequests archive"
        >
          {SIDEQUEST_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`cursor-pointer px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#292824] text-[#FFFCF6]'
                    : 'text-[#292824]/70 hover:bg-[#F6F1E8] hover:text-[#292824]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span className="text-xs tabular-nums text-[#85866D]">
          0{filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      {/* Curated Archive List */}
      <div className="divide-y divide-[#E6DCCE] border-b border-[#E6DCCE]">
        {filtered.map((entry) => (
          <article key={entry.id} className="py-5 first:pt-1">
            <button
              type="button"
              onClick={() => setSelectedEntry(entry)}
              className="group block w-full cursor-pointer text-left"
            >
              <div className="flex items-center justify-between gap-3 text-xs text-[#85866D]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="museum-caption text-[#B66D4C]">{entry.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.medium}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{entry.year}</span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#292824]/35 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B66D4C]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-2 font-serif text-2xl text-[#292824] transition-colors group-hover:text-[#B66D4C]">
                {entry.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#292824]/75">{entry.excerpt}</p>
              <p className="mt-2.5 text-xs text-[#85866D]">{entry.readTime}</p>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
