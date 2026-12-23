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
import { SquiggleAccent } from '../SquiggleAccent';

interface AboutMeViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

const CHAPTER_ACCENTS = ['#E02B7A', '#C81D25', '#2D3A8C', '#E02B7A', '#C81D25'] as const;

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
      <div className="mx-auto max-w-[1140px] px-4 pt-20 pb-20 sm:px-8 sm:pt-24">
        {/* Warm, Conversational Lowercase Running Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-2.5 font-mono-index text-[11px] font-medium tracking-[0.04em] text-[#111111] lowercase">
          <span>01 / about me · welcome to my brain</span>
          <span className="text-[#E02B7A]">{PERSONAL_STORY_DATA.locationLabel} ✦</span>
        </div>

        {/* ================================================================ */}
        {/* 1. HANDMADE PORTRAIT & CONVERSATIONAL INTRO SPREAD               */}
        {/* ================================================================ */}
        <section className="overflow-visible rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[6px_6px_0_#111111]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Slightly Tilted Handmade Portrait with Masking Tape & Stamp */}
            <div className="riso-halftone-ink relative flex flex-col items-center justify-center border-b-[1.5px] border-[#111111] px-6 py-9 sm:p-10 lg:col-span-4 lg:border-r-[1.5px] lg:border-b-0">
              <figure className="group relative w-full max-w-[270px] transition-transform duration-300 ease-out lg:-rotate-[1.5deg] lg:hover:rotate-0">
                {/* Translucent Masking-Tape Strip Across Top Edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-3 border border-[#111111]/20 bg-[#F3E5C3]/80 shadow-[0_1px_2px_rgba(17,17,17,0.08)]"
                />

                {/* Tiny Postage Stamp Corner Tag */}
                <span
                  aria-hidden="true"
                  className="font-mono-index pointer-events-none absolute -top-2.5 -right-2.5 z-20 rotate-6 rounded-[2px] border-[1.5px] border-dashed border-[#C81D25] bg-[#F6F4EF] px-2 py-0.5 text-[9px] font-bold tracking-[0.06em] text-[#C81D25] lowercase shadow-[2px_2px_0_#111111]"
                >
                  ph ↔ fi
                </span>

                <div className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-2.5 shadow-[5px_5px_0_#E02B7A] transition-shadow duration-300 group-hover:shadow-[6px_6px_0_#111111]">
                  <div className="aspect-[4/5] overflow-hidden border border-[#111111] bg-[#FFFFFF]">
                    <ExhibitImage
                      src={portraitSrc}
                      alt="Portrait of Fae (Faye Bautista)"
                      title="fae"
                      caption="fae · sto. tomas"
                      loading="eager"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between font-mono-index text-[10px] font-medium text-[#111111] lowercase">
                    <span>fae · sto. tomas</span>
                    <span className="text-[#C81D25]">gmt+8</span>
                  </figcaption>
                </div>

                {/* Cheeky Handwritten Margin Aside */}
                <p className="font-script mt-3 text-right text-[21px] leading-none text-[#E02B7A]">
                  ← yes, actual photo
                </p>
              </figure>
            </div>

            {/* Warm Iced-Coffee Intro Column */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-8 lg:p-11">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-index text-[11px] text-[#C81D25] lowercase">
                  <span className="font-bold">✦ personal notes</span>
                  <span aria-hidden="true" className="text-[#111111]/30">
                    /
                  </span>
                  <span className="text-[#42403C]">no pitch decks allowed in this room</span>
                </div>

                <div className="relative mt-3.5 inline-block">
                  <h1 className="font-serif text-5xl leading-[0.96] tracking-[-0.035em] text-[#111111] sm:text-6xl lg:text-[4.15rem]">
                    {PERSONAL_STORY_DATA.headlineMain}{' '}
                    <em className="block italic text-[#E02B7A] sm:inline">
                      {PERSONAL_STORY_DATA.headlineAside}
                    </em>
                  </h1>
                  <SquiggleAccent
                    variant="loop"
                    color="#E02B7A"
                    className="-mt-1 -ml-1 h-8 w-36 sm:w-44"
                  />
                </div>

                <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.86] text-[#111111]/90">
                  {PERSONAL_STORY_DATA.shortBio}
                </p>
              </div>

              {/* Candid Margin Note (Replaces Stiff Pull-Quote) */}
              <aside className="relative mt-7 rounded-[2px] border-[1.5px] border-dashed border-[#C81D25] bg-[#F6F4EF] px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-index text-[10.5px] font-bold tracking-[0.04em] text-[#C81D25] lowercase">
                    {PERSONAL_STORY_DATA.marginNoteLabel}
                  </span>
                  <span className="font-script text-lg leading-none text-[#E02B7A]">
                    honest disclaimer ↓
                  </span>
                </div>
                <p className="mt-2 font-serif text-[1.38rem] leading-[1.24] text-[#111111]">
                  {PERSONAL_STORY_DATA.marginNoteText}
                </p>
              </aside>
            </div>
          </div>

          {/* Candid "currently" Quick-Facts Strip */}
          <div className="grid grid-cols-1 divide-y-[1.5px] divide-[#111111] border-t-[1.5px] border-[#111111] bg-[#F6F4EF] sm:grid-cols-2 sm:divide-x-[1.5px] lg:grid-cols-4 lg:divide-y-0">
            {PERSONAL_STORY_DATA.currently.map((fact, idx) => (
              <div key={fact.label} className="px-5 py-4">
                <p
                  className="font-mono-index text-[10px] font-bold tracking-[0.04em] lowercase"
                  style={{ color: idx % 2 === 0 ? '#E02B7A' : '#C81D25' }}
                >
                  {fact.label}:
                </p>
                <p className="mt-1 font-serif text-[1.45rem] leading-[1.08] tracking-[-0.02em] text-[#111111]">
                  {fact.value}
                </p>
                <p className="mt-1 font-mono-index text-[10.5px] leading-snug text-[#42403C] lowercase">
                  {fact.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. FIVE CONVERSATIONAL STORY CHAPTERS WITH MARGIN ANNOTATIONS    */}
        {/* ================================================================ */}
        <section aria-label="personal story chapters" className="mt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-[#111111] pb-3.5">
            <div>
              <p className="font-mono-index text-[11px] font-bold tracking-[0.04em] text-[#E02B7A] lowercase">
                ✦ five tiny chapters · coffee-table edition
              </p>
              <h2 className="mt-1 font-serif text-4xl leading-[0.98] tracking-[-0.03em] text-[#111111] sm:text-5xl">
                the longer answer to “so what do you actually do?”
              </h2>
            </div>
            <span className="font-script text-2xl text-[#C81D25]">scribbled in the margins ★</span>
          </div>

          <div className="space-y-6">
            {PERSONAL_STORY_DATA.chapters.map((chapter, idx) => {
              const accent = CHAPTER_ACCENTS[idx % CHAPTER_ACCENTS.length];
              const slightTilt =
                idx % 2 === 0 ? 'lg:hover:-rotate-[0.35deg]' : 'lg:hover:rotate-[0.35deg]';

              return (
                <article
                  key={chapter.index}
                  className={`grid grid-cols-1 gap-5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#111111] transition-transform duration-200 sm:p-8 lg:grid-cols-12 lg:gap-8 ${slightTilt}`}
                >
                  <div className="flex flex-col justify-between border-b border-[#111111]/15 pb-4 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
                    <div>
                      <div className="flex items-center gap-2 font-mono-index text-[10.5px] font-bold tracking-[0.04em] lowercase">
                        <span className="tabular-nums" style={{ color: accent }}>
                          {chapter.index} ★
                        </span>
                        <span aria-hidden="true" className="text-[#111111]/30">
                          /
                        </span>
                        <span className="text-[#42403C]">{chapter.kicker}</span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-3xl leading-[1.04] tracking-[-0.025em] text-[#111111]">
                        {chapter.title}
                      </h3>
                    </div>

                    <p
                      className="font-script mt-4 text-[22px] leading-snug"
                      style={{ color: accent }}
                    >
                      ↳ {chapter.marginNote}
                    </p>
                  </div>

                  <div className="flex items-center lg:col-span-7">
                    <p className="max-w-[52ch] text-[15px] leading-[1.84] text-[#111111]/88">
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
          className="mt-12 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] p-6 shadow-[4px_4px_0_#111111] sm:p-8"
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono-index text-[10.5px] font-bold tracking-[0.04em] text-[#E02B7A] lowercase">
                ✦ okay, enough about my house
              </p>
              <p className="mt-1 font-serif text-3xl leading-tight tracking-[-0.025em] text-[#111111]">
                where to next?
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSwitchSection('my-work')}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-[#FFFFFF] lowercase shadow-[3px_3px_0_#2D3A8C] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#2D3A8C]"
              >
                <span>want the formal cv &amp; client work?</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSwitchSection('sidequests')}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-4 py-2.5 text-[11px] font-medium tracking-[0.04em] text-[#111111] lowercase transition-colors hover:bg-[#E02B7A] hover:border-[#E02B7A] hover:text-[#FFFFFF]"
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
