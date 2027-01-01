import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  getActivePortraitImage,
  PERSONAL_STORY_DATA,
  type LegalPageId,
  type SectionId,
} from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { NextRoomFooter } from '../NextRoomFooter';

interface AboutMeViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  onOpenLegal: (page: LegalPageId) => void;
  isExiting: boolean;
}

export function AboutMeView({
  onBackToRoom,
  onSwitchSection,
  onOpenLegal,
  isExiting,
}: AboutMeViewProps) {
  const [portraitSrc] = useState<string>(() => getActivePortraitImage());

  return (
    <FullPageShell
      sectionId="about-me"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
    >
      <div className="mx-auto max-w-[1060px] px-4 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] sm:px-8 sm:pt-28 sm:pb-24">
        {/* Top Running Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 pb-3.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] uppercase sm:mb-10">
          <span>01 / About Me</span>
          <span className="text-[#7C4A42]">Sto. Tomas, PH ↔ Kokkola, FI</span>
        </div>

        {/* ================================================================ */}
        {/* HERO SPREAD: PUNCHY BIO + EDITORIAL PORTRAIT                     */}
        {/* ================================================================ */}
        <section
          aria-label="Personal introduction"
          className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[2.45rem] leading-[1.04] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-6xl lg:text-[4.25rem]">
              {PERSONAL_STORY_DATA.headlineMain}{' '}
              <em className="block font-normal italic text-[#7C4A42]">
                {PERSONAL_STORY_DATA.headlineAside}
              </em>
            </h1>

            <div className="red-thread-rule mt-7 max-w-xs" aria-hidden="true" />

            <p className="mt-7 max-w-[54ch] text-[16px] leading-[1.8] text-[#1C1917]/85">
              {PERSONAL_STORY_DATA.shortBio}
            </p>

            {/* Compact Margin Note */}
            <aside className="mt-7 max-w-[50ch] rounded-[10px] border border-[#1C1917]/10 bg-[#FAF8F5] px-5 py-4">
              <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#7C4A42] uppercase">
                {PERSONAL_STORY_DATA.marginNoteLabel}
              </p>
              <p className="mt-1.5 text-base leading-relaxed text-[#57534E] sm:text-sm">
                {PERSONAL_STORY_DATA.marginNoteText}
              </p>
            </aside>

            {/* Quick Fact Strip */}
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#1C1917]/12 pt-6 sm:grid-cols-4">
              {PERSONAL_STORY_DATA.currently.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
                    {fact.label}
                  </dt>
                  <dd className="font-serif mt-1 text-lg leading-snug text-[#1C1917]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="mx-auto w-full max-w-[340px] lg:col-span-5 lg:mx-0 lg:ml-auto">
            <div className="museum-card overflow-hidden p-3">
              <div className="aspect-[4/5] overflow-hidden rounded-[6px]">
                <ExhibitImage
                  src={portraitSrc}
                  alt="Portrait of Faye Bautista"
                  title="Faye Bautista"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between px-1 font-mono-index text-[10px] tracking-[0.12em] text-[#78716C] uppercase">
                <span>{PERSONAL_STORY_DATA.locationLabel}</span>
                <span>GMT+8</span>
              </figcaption>
            </div>
          </figure>
        </section>

        {/* ================================================================ */}
        {/* FIVE SHORT, PUNCHY CHAPTERS                                      */}
        {/* ================================================================ */}
        <section aria-label="Five chapters" className="mt-16 border-t border-[#1C1917]/12 pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[#1C1917] sm:text-4xl">
              Five Quick Notes
            </h2>
            <span className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
              The non-CV version
            </span>
          </div>

          <div className="divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10">
            {PERSONAL_STORY_DATA.chapters.map((chapter) => (
              <article
                key={chapter.index}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:gap-8"
              >
                <div className="flex items-baseline gap-3 md:col-span-4">
                  <span className="font-mono-index text-[11px] tabular-nums text-[#7C4A42]">
                    {chapter.index}
                  </span>
                  <div>
                    <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
                      {chapter.kicker}
                    </p>
                    <h3 className="font-serif mt-0.5 text-[1.45rem] leading-snug font-medium text-[#1C1917]">
                      {chapter.title}
                    </h3>
                  </div>
                </div>
                <p className="text-base leading-[1.78] text-[#57534E] sm:text-[14.5px] md:col-span-8">
                  {chapter.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-base text-[#57534E] sm:text-sm">
              Looking for credentials, systems, and client work?
            </p>
            <button
              type="button"
              onClick={() => onSwitchSection('my-work')}
              className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 sm:min-h-0"
            >
              <span>Go to My Work</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        <NextRoomFooter
          currentSection="about-me"
          onSwitchSection={onSwitchSection}
          onOpenLegal={onOpenLegal}
        />
      </div>
    </FullPageShell>
  );
}
