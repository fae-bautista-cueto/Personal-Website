import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Info,
  Layers,
  Users,
} from 'lucide-react';
import {
  SCHOOL_MMDC_DATA,
  type LegalPageId,
  type MmdcModule,
  type SectionId,
} from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { NextRoomFooter } from '../NextRoomFooter';

interface SchoolViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  onOpenLegal: (page: LegalPageId) => void;
  isExiting: boolean;
}

export function SchoolView({
  onBackToRoom,
  onSwitchSection,
  onOpenLegal,
  isExiting,
}: SchoolViewProps) {
  const stops = SCHOOL_MMDC_DATA.modules;
  const [selectedCode, setSelectedCode] = useState<string>(stops[0].code);
  const [isNoteOpenMobile, setIsNoteOpenMobile] = useState(false);

  const activeIdx = Math.max(
    0,
    stops.findIndex((m) => m.code === selectedCode),
  );
  const activeStop: MmdcModule = stops[activeIdx] ?? stops[0];

  const stepStop = (delta: -1 | 1) => {
    if (stops.length <= 1) return;
    const next = (activeIdx + delta + stops.length) % stops.length;
    setSelectedCode(stops[next].code);
  };

  return (
    <FullPageShell
      sectionId="school"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
    >
      <div className="mx-auto max-w-[1240px] px-4 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] sm:px-8 sm:pt-28 sm:pb-24">
        {/* Quiet Running Academic Index Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 pb-3.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] uppercase">
          <span>03 / MMDC Study Index · Term 1 Live Builds</span>
          <span className="text-[#395261]">{SCHOOL_MMDC_DATA.termLabel}</span>
        </div>

        {/* Asymmetric Editorial Masthead Spread */}
        <section className="museum-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 8 cols: Refined Serif Title + Comfortable Reading Overview */}
            <div className="p-5 sm:p-11 lg:col-span-8 lg:border-r lg:border-[#1C1917]/10">
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#395261] uppercase">
                Academic Coursework Archive
              </p>

              <h1 className="font-serif mt-3 text-[2.15rem] leading-[1.06] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl lg:text-[3.5rem]">
                {SCHOOL_MMDC_DATA.institution}
              </h1>

              <p className="mt-3 font-mono-index text-[11px] tracking-[0.1em] text-[#7C4A42] uppercase">
                {SCHOOL_MMDC_DATA.program}
              </p>
              <p className="mt-5 max-w-[56ch] text-base leading-[1.8] text-[#57534E] sm:text-[15px]">
                {SCHOOL_MMDC_DATA.overview}
              </p>
            </div>

            {/* Right 4 cols: Soft Pale Sky Gallery Panel */}
            <aside className="flex flex-col justify-between border-t border-[#1C1917]/10 bg-[#D7E2E8]/32 p-5 sm:p-9 lg:col-span-4 lg:border-t-0">
              <div>
                <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-2.5 font-mono-index text-[10px] tracking-[0.14em] text-[#395261] uppercase">
                  <span>In This Issue</span>
                  <span className="tabular-nums text-[#57534E]">
                    {stops.length} Live Builds
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {stops.map((stop) => (
                    <button
                      key={stop.code}
                      type="button"
                      onClick={() => setSelectedCode(stop.code)}
                      className={`font-mono-index min-h-[40px] cursor-pointer rounded-full border px-3.5 py-1 text-[10px] tracking-[0.1em] uppercase transition-colors duration-200 sm:min-h-0 sm:px-3 ${
                        stop.code === activeStop.code
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                          : 'border-[#1C1917]/14 bg-[#FAF8F5] text-[#57534E] hover:border-[#1C1917]/32 hover:text-[#1C1917]'
                      }`}
                    >
                      {stop.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-[8px] border border-[#1C1917]/10 bg-[#FAF8F5] p-4.5">
                <p className="font-mono-index text-[9.5px] tracking-[0.14em] text-[#395261] uppercase">
                  Learning Model
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                  {SCHOOL_MMDC_DATA.learningModel}
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* ================================================================ */}
        {/* STRUCTURED EDITORIAL INDEX + DELIVERABLE READING SPREAD          */}
        {/* ================================================================ */}
        <div className="mt-10 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT 5 COLS: Structured Editorial Index */}
          <nav
            aria-label="MMDC Term 1 projects"
            className="museum-card overflow-hidden lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[#1C1917]/10 bg-[#EDE9E1]/55 px-6 py-3.5 font-mono-index text-[10px] tracking-[0.16em] text-[#57534E] uppercase">
              <span>Term 1 Deliverables</span>
              <span className="tabular-nums text-[#78716C]">01 — 0{stops.length}</span>
            </div>

            <div className="divide-y divide-[#1C1917]/10">
              {stops.map((stop, idx) => {
                const isActive = stop.code === activeStop.code;
                const issueNum = String(idx + 1).padStart(2, '0');

                return (
                  <button
                    key={stop.code}
                    type="button"
                    onClick={() => setSelectedCode(stop.code)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group flex w-full cursor-pointer items-start justify-between gap-4 p-5.5 text-left transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#D7E2E8]/42 text-[#1C1917]'
                        : 'bg-[#FAF8F5] text-[#1C1917] hover:bg-[#EDE9E1]/40'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <span
                        className={`font-serif text-[2rem] leading-[0.9] font-normal tabular-nums ${
                          isActive ? 'text-[#395261]' : 'text-[#78716C]/70'
                        }`}
                      >
                        {issueNum}
                      </span>

                      <div className="min-w-0">
                        <div className="font-mono-index flex flex-wrap items-center gap-1.5 text-[10px] tracking-[0.1em] uppercase">
                          <span className="tabular-nums text-[#395261]">{stop.code}</span>
                          <span className="text-[#78716C]">· {stop.courseLabel}</span>
                        </div>
                        <p className="font-serif mt-1.5 text-[1.45rem] leading-[1.15] font-medium text-[#1C1917]">
                          {stop.title}
                        </p>
                        <p className="font-mono-index mt-1.5 truncate text-[10px] text-[#78716C]">
                          {stop.urlLabel}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#78716C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1C1917]"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </nav>

          {/* RIGHT 7 COLS: Active Deliverable Editorial Spread */}
          <article
            key={activeStop.code}
            aria-label={`${activeStop.title} — ${activeStop.code}`}
            className="animate-card-settle museum-card overflow-hidden lg:col-span-7"
          >
            {/* Quiet Metadata Strip */}
            <div className="grid grid-cols-2 border-b border-[#1C1917]/10 bg-[#EDE9E1]/45 font-mono-index text-[10px] tracking-[0.12em] uppercase sm:grid-cols-3">
              <div className="border-r border-[#1C1917]/10 px-3.5 py-2.5 text-[#395261] sm:px-5 sm:py-3">
                {activeStop.code} · {activeStop.courseLabel}
              </div>
              <div className="px-3.5 py-2.5 text-[#78716C] sm:border-r sm:border-[#1C1917]/10 sm:px-5 sm:py-3">
                {activeStop.term}
              </div>
              <div className="col-span-2 border-t border-[#1C1917]/10 bg-[#D9E2D5]/38 px-3.5 py-2.5 text-[#3F5240] sm:col-span-1 sm:border-t-0 sm:px-5 sm:py-3">
                {activeStop.statusBadge}
              </div>
            </div>

            <div className="p-5 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-serif text-[1.85rem] leading-[1.08] font-normal tracking-[-0.015em] text-[#1C1917] sm:text-[2.6rem]">
                    {activeStop.title}
                  </h2>
                  <p className="font-mono-index mt-2 text-[11px] tracking-[0.06em] text-[#78716C]">
                    {activeStop.roleCourse}
                  </p>
                </div>

                <a
                  href={activeStop.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2.5 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 sm:min-h-0"
                >
                  <span>Visit Live Build</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Framed Plate Preview on Soft Linen Mat */}
              {activeStop.image && (
                <div className="group mt-7">
                  <div className="rounded-[10px] border border-[#1C1917]/10 bg-[#EDE9E1]/60 p-3.5 transition-colors group-hover:border-[#1C1917]/24">
                    <div className="overflow-hidden rounded-[6px] border border-[#1C1917]/10 bg-[#FAF8F5] p-1.5">
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#FAF8F5]">
                        <ExhibitImage
                          src={activeStop.image}
                          alt={activeStop.imageAlt}
                          title={activeStop.title}
                          caption={`${activeStop.code} · ${activeStop.courseLabel}`}
                          subtitle={activeStop.urlLabel}
                          badge={`${activeStop.term} · 0${activeIdx + 1}`}
                          variant="artifact"
                          fit="contain"
                          className="transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Guardrail / Status Notice */}
              {activeStop.guardrailNote && (
                <div className="mt-7 flex items-start gap-3 rounded-[8px] border border-[#1C1917]/10 bg-[#EFE7CE]/45 px-5 py-4">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6B5B35]" aria-hidden="true" />
                  <div>
                    <span className="font-mono-index block text-[10px] tracking-[0.14em] text-[#6B5B35] uppercase">
                      Guardrail &amp; Status
                    </span>
                    <p className="mt-1 max-w-[54ch] text-xs leading-relaxed text-[#57534E]">
                      {activeStop.guardrailNote}
                    </p>
                  </div>
                </div>
              )}

              {/* Editorial Summary Column */}
              <p className="mt-7 max-w-[56ch] text-base leading-[1.82] text-[#57534E] sm:text-[15px]">
                {activeStop.summary}
              </p>

              {/* Highlights List */}
              <ul className="mt-6 max-w-[56ch] space-y-2.5 text-base leading-relaxed text-[#57534E] sm:text-sm">
                {activeStop.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="font-mono-index mt-0.5 text-[11px] text-[#78716C]"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Collaborators Box */}
              {activeStop.collaborators && activeStop.collaborators.length > 0 && (
                <div className="mt-7 flex items-start gap-3 rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/40 px-5 py-4">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#395261]" aria-hidden="true" />
                  <div>
                    <span className="museum-caption block text-[#395261]">
                      Collaborators (S1103 · Group 2)
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      {activeStop.collaborators.join(' · ')}
                    </p>
                  </div>
                </div>
              )}

              {/* Build & Hosting Box */}
              <div className="mt-4 flex items-start gap-3 rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/40 px-5 py-4">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#78716C]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="museum-caption block text-[#78716C]">Build &amp; Hosting</span>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                    {activeStop.buildNotes}
                  </p>
                  <a
                    href={activeStop.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-index mt-2 inline-flex items-center gap-1 text-[10.5px] text-[#395261] underline decoration-[#395261]/35 underline-offset-4 transition-colors hover:text-[#1C1917]"
                  >
                    <span className="break-all">{activeStop.url}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Clean Unboxed Monospace Index Tags */}
              <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[#1C1917]/10 pt-4 font-mono-index text-[10px] tracking-[0.12em] text-[#78716C]">
                {activeStop.tags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-2.5">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span className="uppercase">{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Quiet Entry Stepping Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1C1917]/10 bg-[#EDE9E1]/45 px-5 py-3.5 sm:px-10 sm:py-4">
              <span className="font-mono-index text-[10.5px] tracking-[0.14em] tabular-nums text-[#78716C]">
                Entry 0{activeIdx + 1} / 0{stops.length}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepStop(-1)}
                  disabled={stops.length <= 1}
                  className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-1.5 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 disabled:opacity-35 sm:min-h-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepStop(1)}
                  disabled={stops.length <= 1}
                  className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917] bg-[#1C1917] px-4 py-1.5 text-[10px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 disabled:opacity-35 sm:min-h-0"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* ================================================================ */}
        {/* UNDERSTATED ACADEMIC ARCHIVE & ATTRIBUTION DISCLAIMER            */}
        {/* ================================================================ */}
        <aside
          aria-label="Academic archive and attribution note"
          className="museum-card mt-10 px-5 py-4 sm:px-8 sm:py-6"
        >
          {/* Mobile collapsible header */}
          <button
            type="button"
            onClick={() => setIsNoteOpenMobile((prev) => !prev)}
            aria-expanded={isNoteOpenMobile}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 text-left sm:hidden"
          >
            <span className="font-mono-index text-[10px] tracking-[0.12em] text-[#78716C]">
              [ note · academic archive &amp; attribution ]
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 shrink-0 text-[#57534E] transition-transform duration-200 ${
                isNoteOpenMobile ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Desktop header tag */}
          <p className="font-mono-index hidden text-[10px] tracking-[0.12em] text-[#78716C] sm:block">
            [ note · academic archive &amp; attribution ]
          </p>

          {/* Body & footer (collapsible on mobile, always visible on sm+) */}
          <div className={isNoteOpenMobile ? 'mt-3 block' : 'mt-3 hidden sm:block'}>
            <p className="text-base leading-[1.78] text-[#57534E] sm:text-[13.5px]">
              this room archives actual coursework and creative outputs built for Term 1 (A.Y.
              2026–2027) at Mapúa Malayan Digital College (MMDC). this website is a personal
              portfolio and is not officially affiliated with, endorsed by, or maintained by MMDC.
              course codes, prompts, and live builds are showcased strictly for educational and
              portfolio purposes. collaborative projects (MO-HUM080 · Group 5 and MO-SS033 · Group
              2) reflect shared group deliverables and are hosted with respect to all contributing
              teammates. individual reflective work (MO-SS031 · Seven Minutes) is non-clinical and
              stored locally in the browser.
            </p>
            <p className="font-mono-index mt-3.5 border-t border-[#1C1917]/10 pt-3 text-[10.5px] leading-relaxed text-[#78716C]">
              for removal, credit updates, or academic inquiries →{' '}
              <button
                type="button"
                onClick={() => onSwitchSection('contact')}
                className="cursor-pointer text-[#1C1917] underline decoration-[#7C4A42]/50 underline-offset-4 transition-colors hover:text-[#7C4A42]"
              >
                contact via the Contact room.
              </button>
            </p>
          </div>
        </aside>

        {/* Footer: Next → Sidequests */}
        <NextRoomFooter
          currentSection="school"
          onSwitchSection={onSwitchSection}
          onOpenLegal={onOpenLegal}
        />
      </div>
    </FullPageShell>
  );
}
