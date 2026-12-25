import { useMemo, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  getActivePortraitImage,
  PERSONAL_STORY_DATA,
  type SectionId,
} from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { NextRoomFooter } from '../NextRoomFooter';

interface AboutMeViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

const CHAPTER_SWATCHES = [
  { swatch: '#E8D6D1', ink: '#7C4A42' },
  { swatch: '#D9E2D5', ink: '#3F5240' },
  { swatch: '#D7E2E8', ink: '#395261' },
  { swatch: '#EFE7CE', ink: '#6B5B35' },
  { swatch: '#E8D6D1', ink: '#7C4A42' },
] as const;

export function AboutMeView({ onBackToRoom, onSwitchSection, isExiting }: AboutMeViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const portraitSrc = useMemo(() => getActivePortraitImage(), []);

  return (
    <FullPageShell
      sectionId="about-me"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
      scrollContainerRef={scrollRef}
    >
      <div className="mx-auto max-w-[1120px] px-4 pt-24 pb-24 sm:px-8 sm:pt-28">
        {/* Quiet Running Gallery Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 pb-3.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] lowercase">
          <span>01 / about me · welcome to my brain</span>
          <span className="text-[#7C4A42]">{PERSONAL_STORY_DATA.locationLabel}</span>
        </div>

        {/* ================================================================ */}
        {/* 1. EDITORIAL PORTRAIT & CONVERSATIONAL INTRO SPREAD              */}
        {/* ================================================================ */}
        <section className="museum-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Tactile Archival Portrait Frame on Soft Dusty-Blush Linen */}
            <div className="relative flex flex-col items-center justify-center border-b border-[#1C1917]/10 bg-[#E8D6D1]/28 px-7 py-10 sm:p-11 lg:col-span-4 lg:border-r lg:border-b-0">
              <figure className="group relative w-full max-w-[260px] transition-transform duration-300 ease-out lg:-rotate-[1deg] lg:hover:rotate-0">
                {/* Translucent Archival Masking Tape */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 z-20 h-5 w-20 -translate-x-1/2 -rotate-2 border border-[#1C1917]/10 bg-[#FAF8F5]/82 backdrop-blur-[2px]"
                />

                {/* Quiet Corner Stamp */}
                <span
                  aria-hidden="true"
                  className="font-mono-index pointer-events-none absolute -top-2.5 -right-2.5 z-20 rotate-3 rounded-[4px] border border-[#1C1917]/12 bg-[#FAF8F5] px-2 py-0.5 text-[9.5px] tracking-[0.1em] text-[#7C4A42] lowercase shadow-[0_4px_12px_rgba(28,25,23,0.06)]"
                >
                  ph ↔ fi
                </span>

                <div className="rounded-[8px] border border-[#1C1917]/12 bg-[#FAF8F5] p-2.5 shadow-[0_10px_28px_rgba(28,25,23,0.07)] transition-shadow duration-300 group-hover:shadow-[0_14px_34px_rgba(28,25,23,0.10)]">
                  <div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-[#EDE9E1]">
                    <ExhibitImage
                      src={portraitSrc}
                      alt="Portrait of Fae (Faye Bautista)"
                      title="fae"
                      caption="fae · sto. tomas"
                      loading="eager"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between px-0.5 font-mono-index text-[10px] tracking-[0.08em] text-[#57534E] lowercase">
                    <span>fae · sto. tomas</span>
                    <span className="text-[#78716C]">gmt+8</span>
                  </figcaption>
                </div>

                {/* Soft Personal Handwritten Margin Note */}
                <p className="font-script mt-3 text-right text-[20px] leading-none font-medium text-[#7C4A42]/85">
                  ← yes, actual photo
                </p>
              </figure>
            </div>

            {/* Warm Intro Editorial Column */}
            <div className="flex flex-col justify-between p-7 sm:p-11 lg:col-span-8 lg:p-12">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-index text-[10.5px] tracking-[0.12em] text-[#78716C] lowercase">
                  <span className="text-[#7C4A42]">personal notes</span>
                  <span aria-hidden="true" className="text-[#1C1917]/25">
                    ·
                  </span>
                  <span>no pitch decks allowed in this room</span>
                </div>

                <h1 className="font-serif mt-4 text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl lg:text-[3.5rem]">
                  {PERSONAL_STORY_DATA.headlineMain}{' '}
                  <em className="block font-normal italic text-[#7C4A42] sm:inline">
                    {PERSONAL_STORY_DATA.headlineAside}
                  </em>
                </h1>

                <p className="mt-6 max-w-[56ch] text-[15.5px] leading-[1.82] text-[#57534E]">
                  {PERSONAL_STORY_DATA.shortBio}
                </p>
              </div>

              {/* Candid Margin Note */}
              <aside className="mt-9 rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/50 px-6 py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
                    {PERSONAL_STORY_DATA.marginNoteLabel}
                  </span>
                  <span className="font-serif text-sm italic text-[#7C4A42]">
                    honest disclaimer
                  </span>
                </div>
                <p className="mt-2.5 font-serif text-[1.45rem] leading-[1.32] font-normal text-[#1C1917]">
                  {PERSONAL_STORY_DATA.marginNoteText}
                </p>
              </aside>
            </div>
          </div>

          {/* Candid "currently" Quick-Facts Strip — Warm Muted Butter Wash */}
          <div className="grid grid-cols-1 divide-y divide-[#1C1917]/10 border-t border-[#1C1917]/10 bg-[#EFE7CE]/40 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {PERSONAL_STORY_DATA.currently.map((fact) => (
              <div key={fact.label} className="px-6 py-5">
                <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#6B5B35] uppercase">
                  {fact.label}
                </p>
                <p className="font-serif mt-1.5 text-[1.55rem] leading-[1.12] font-medium text-[#1C1917]">
                  {fact.value}
                </p>
                <p className="mt-1.5 font-mono-index text-[10.5px] leading-relaxed text-[#57534E] lowercase">
                  {fact.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. FIVE CONVERSATIONAL STORY CHAPTERS WITH MARGIN ANNOTATIONS    */}
        {/* ================================================================ */}
        <section aria-label="personal story chapters" className="mt-16">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4 border-b border-[#1C1917]/12 pb-4">
            <div>
              <p className="font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] lowercase">
                five tiny chapters · coffee-table edition
              </p>
              <h2 className="font-serif mt-1.5 text-3xl leading-[1.1] font-normal tracking-[-0.015em] text-[#1C1917] sm:text-4xl">
                the longer answer to “so what do you actually do?”
              </h2>
            </div>
            <span className="font-serif text-base italic text-[#7C4A42]">
              notes in the margin
            </span>
          </div>

          <div className="space-y-5">
            {PERSONAL_STORY_DATA.chapters.map((chapter, idx) => {
              const palette = CHAPTER_SWATCHES[idx % CHAPTER_SWATCHES.length];

              return (
                <article
                  key={chapter.index}
                  className="museum-card-interactive grid grid-cols-1 gap-6 p-7 sm:p-9 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="flex flex-col justify-between border-b border-[#1C1917]/10 pb-5 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 font-mono-index text-[10px] tracking-[0.14em] lowercase">
                        <span
                          aria-hidden="true"
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: palette.swatch }}
                        />
                        <span className="tabular-nums" style={{ color: palette.ink }}>
                          {chapter.index}
                        </span>
                        <span aria-hidden="true" className="text-[#1C1917]/25">
                          ·
                        </span>
                        <span className="text-[#78716C]">{chapter.kicker}</span>
                      </div>

                      <h3 className="font-serif mt-3 text-[1.85rem] leading-[1.15] font-normal tracking-[-0.01em] text-[#1C1917] sm:text-[2rem]">
                        {chapter.title}
                      </h3>
                    </div>

                    <p
                      className="font-serif mt-5 text-[17px] leading-snug italic"
                      style={{ color: palette.ink }}
                    >
                      ↳ {chapter.marginNote}
                    </p>
                  </div>

                  <div className="flex items-center lg:col-span-7">
                    <p className="max-w-[56ch] text-[15px] leading-[1.84] text-[#57534E]">
                      {chapter.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. SOFT BOTTOM CTAS TO MY WORK & SIDEQUESTS                      */}
        {/* ================================================================ */}
        <section
          aria-label="continue exploring"
          className="museum-card mt-14 p-7 sm:p-9"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] lowercase">
                okay, enough about my house
              </p>
              <p className="font-serif mt-1 text-3xl leading-tight font-normal text-[#1C1917]">
                where to next?
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSwitchSection('my-work')}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2.5 text-[10.5px] tracking-[0.1em] text-[#FAF8F5] lowercase transition-opacity duration-200 hover:opacity-88"
              >
                <span>want the formal cv &amp; client work?</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSwitchSection('sidequests')}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/16 bg-[#FAF8F5] px-5 py-2.5 text-[10.5px] tracking-[0.1em] text-[#1C1917] lowercase transition-colors duration-200 hover:border-[#1C1917]/35 hover:bg-[#EDE9E1]/55"
              >
                <span>or wander into the sidequests</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Booklet Footer: Next Room → My Work */}
        <NextRoomFooter currentSection="about-me" onSwitchSection={onSwitchSection} />
      </div>
    </FullPageShell>
  );
}
