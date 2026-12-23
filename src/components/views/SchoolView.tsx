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
import { SCHOOL_MMDC_DATA, type MmdcModule, type SectionId } from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { NextRoomFooter } from '../NextRoomFooter';
import { SquiggleAccent } from '../SquiggleAccent';

interface SchoolViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

export function SchoolView({ onBackToRoom, onSwitchSection, isExiting }: SchoolViewProps) {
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
      <div className="mx-auto max-w-[1260px] px-4 pt-20 pb-24 sm:px-8 sm:pt-24">
        {/* Crisp Editorial Zine Running Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-2.5 font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#111111] uppercase">
          <span>ISSUE 01 · 03 / MMDC STUDY INDEX</span>
          <span className="text-[#2D3A8C]">{SCHOOL_MMDC_DATA.termLabel}</span>
        </div>

        {/* Asymmetric Editorial Masthead Spread */}
        <section className="overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[6px_6px_0_#2D3A8C]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 8 cols: Oversized Editorial Title + Narrow Column Overview */}
            <div className="p-7 sm:p-10 lg:col-span-8 lg:border-r-[1.5px] lg:border-[#111111]">
              <p className="font-mono-index text-[10.5px] font-bold tracking-[0.12em] text-[#2D3A8C] uppercase">
                [ 03 · MMDC STUDY INDEX ]
              </p>

              <div className="relative mt-3 inline-block">
                <h1 className="font-serif text-4xl leading-[0.95] tracking-[-0.04em] text-[#111111] sm:text-5xl lg:text-[4rem]">
                  {SCHOOL_MMDC_DATA.institution}
                </h1>
                <SquiggleAccent variant="underline" color="#2D3A8C" className="mt-1 h-4 w-44" />
              </div>

              <p className="mt-3 font-mono-index text-xs font-medium tracking-[0.06em] text-[#2D3A8C] uppercase">
                {SCHOOL_MMDC_DATA.program}
              </p>
              <p className="mt-4 max-w-[52ch] text-sm leading-[1.78] text-[#42403C] sm:text-[15px]">
                {SCHOOL_MMDC_DATA.overview}
              </p>
            </div>

            {/* Right 4 cols: Cobalt Riso Halftone Contrast Plate */}
            <aside className="riso-halftone-cobalt flex flex-col justify-between border-t-[1.5px] border-[#111111] p-6 sm:p-8 lg:col-span-4 lg:border-t-0">
              <div>
                <div className="flex items-center justify-between border-b border-[#111111] pb-2 font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#111111] uppercase">
                  <span>IN THIS ISSUE</span>
                  <span className="tabular-nums text-[#2D3A8C]">{stops.length} LIVE BUILDS</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {stops.map((stop) => (
                    <button
                      key={stop.code}
                      type="button"
                      onClick={() => setSelectedCode(stop.code)}
                      className={`font-mono-index cursor-pointer rounded-[2px] border border-[#111111] px-2.5 py-1 text-[10.5px] font-medium tracking-[0.06em] uppercase transition-colors ${
                        stop.code === activeStop.code
                          ? 'bg-[#2D3A8C] text-[#FFFFFF] border-[#2D3A8C]'
                          : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]'
                      }`}
                    >
                      {stop.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-[1.5px] border-[#111111] bg-[#FFFFFF] p-4">
                <p className="font-mono-index text-[9.5px] font-bold tracking-[0.12em] text-[#2D3A8C] uppercase">
                  LEARNING MODEL
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#42403C]">
                  {SCHOOL_MMDC_DATA.learningModel}
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* ================================================================ */}
        {/* "IN THIS ISSUE" MAGAZINE INDEX + EDITORIAL DELIVERABLE SPREAD    */}
        {/* ================================================================ */}
        <div className="mt-8 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT 5 COLS: Structured Editorial Index ("In This Issue") */}
          <nav
            aria-label="MMDC Term 1 projects"
            className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[4px_4px_0_#111111] lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b-[1.5px] border-[#111111] bg-[#111111] px-5 py-3 font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#FFFFFF] uppercase">
              <span>TERM 1 DELIVERABLES</span>
              <span className="tabular-nums text-[#E02B7A]">01 — 0{stops.length}</span>
            </div>

            <div className="divide-y-[1.5px] divide-[#111111]">
              {stops.map((stop, idx) => {
                const isActive = stop.code === activeStop.code;
                const issueNum = String(idx + 1).padStart(2, '0');

                return (
                  <button
                    key={stop.code}
                    type="button"
                    onClick={() => setSelectedCode(stop.code)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left transition-colors ${
                      isActive
                        ? 'bg-[#2D3A8C] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F6F4EF]'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      {/* Bold Magazine Issue Number */}
                      <span
                        className={`font-serif text-4xl leading-[0.88] tracking-[-0.04em] tabular-nums ${
                          isActive ? 'text-[#FFFFFF]' : 'text-[#2D3A8C]'
                        }`}
                      >
                        {issueNum}
                      </span>

                      <div className="min-w-0">
                        <div className="font-mono-index flex flex-wrap items-center gap-2 text-[10px] tracking-[0.08em] uppercase">
                          <span
                            className={`font-bold tabular-nums ${
                              isActive ? 'text-[#FFFFFF]' : 'text-[#C81D25]'
                            }`}
                          >
                            {stop.code}
                          </span>
                          <span className={isActive ? 'text-[#FFFFFF]/75' : 'text-[#42403C]'}>
                            / {stop.courseLabel}
                          </span>
                        </div>
                        <p className="mt-1.5 font-serif text-2xl leading-[1.06] tracking-[-0.025em]">
                          {stop.title}
                        </p>
                        <p
                          className={`font-mono-index mt-1.5 truncate text-[10px] ${
                            isActive ? 'text-[#FFFFFF]/75' : 'text-[#42403C]'
                          }`}
                        >
                          {stop.urlLabel}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isActive ? 'text-[#FFFFFF]' : 'text-[#111111]'
                      }`}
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
            className="animate-card-settle overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[6px_6px_0_#111111] lg:col-span-7"
          >
            {/* Boxed Metadata Strip */}
            <div className="grid grid-cols-2 border-b-[1.5px] border-[#111111] bg-[#F6F4EF] font-mono-index text-[10px] tracking-[0.1em] uppercase sm:grid-cols-3">
              <div className="border-r border-[#111111] px-4 py-2.5 font-bold text-[#2D3A8C]">
                {activeStop.code} · {activeStop.courseLabel}
              </div>
              <div className="px-4 py-2.5 text-[#42403C] sm:border-r sm:border-[#111111]">
                {activeStop.term}
              </div>
              <div className="col-span-2 border-t border-[#111111] px-4 py-2.5 font-medium text-[#111111] sm:col-span-1 sm:border-t-0">
                {activeStop.statusBadge}
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-serif text-4xl leading-[0.98] tracking-[-0.035em] text-[#111111] sm:text-[2.75rem]">
                    {activeStop.title}
                  </h2>
                  <p className="font-mono-index mt-2 text-xs text-[#42403C]">
                    {activeStop.roleCourse}
                  </p>
                </div>

                <a
                  href={activeStop.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex shrink-0 items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#2D3A8C] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#2D3A8C]"
                >
                  <span>Visit Live Build</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Framed Plate Preview over Cobalt Halftone Strip */}
              {activeStop.image && (
                <a
                  href={activeStop.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-6 block focus:outline-none"
                >
                  <div className="riso-halftone-cobalt rounded-[2px] border-[1.5px] border-[#111111] p-3">
                    <div className="overflow-hidden rounded-[2px] border border-[#111111] bg-[#FFFFFF] p-1.5">
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#FFFFFF]">
                        <ExhibitImage
                          src={activeStop.image}
                          alt={activeStop.imageAlt}
                          title={activeStop.title}
                          caption={`${activeStop.code} · ${activeStop.courseLabel}`}
                          subtitle={activeStop.urlLabel}
                          badge={`${activeStop.term} · 0${activeIdx + 1}`}
                          variant="artifact"
                          fit="contain"
                        />
                      </div>
                    </div>
                  </div>
                </a>
              )}

              {/* Guardrail / Status Notice */}
              {activeStop.guardrailNote && (
                <div className="mt-6 flex items-start gap-3 rounded-[2px] border-[1.5px] border-[#C81D25] bg-[#F6F4EF] px-4 py-3.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C81D25]" aria-hidden="true" />
                  <div>
                    <span className="font-mono-index block text-[10px] font-bold tracking-[0.1em] text-[#C81D25] uppercase">
                      Guardrail &amp; Status
                    </span>
                    <p className="mt-0.5 max-w-[52ch] text-xs leading-relaxed text-[#111111]">
                      {activeStop.guardrailNote}
                    </p>
                  </div>
                </div>
              )}

              {/* Narrow Editorial Summary Column */}
              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.78] text-[#111111]/90">
                {activeStop.summary}
              </p>

              {/* Highlights List */}
              <ul className="mt-5 max-w-[52ch] space-y-2.5 text-sm leading-relaxed text-[#111111]/88">
                {activeStop.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="font-mono-index mt-0.5 text-[11px] font-bold text-[#2D3A8C]"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Collaborators Box */}
              {activeStop.collaborators && activeStop.collaborators.length > 0 && (
                <div className="mt-6 flex items-start gap-3 rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-4 py-3.5">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#2D3A8C]" aria-hidden="true" />
                  <div>
                    <span className="museum-caption block text-[#2D3A8C]">
                      Collaborators (S1103 · Group 2)
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#111111]">
                      {activeStop.collaborators.join(' · ')}
                    </p>
                  </div>
                </div>
              )}

              {/* Build & Hosting Box */}
              <div className="mt-4 flex items-start gap-3 rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-4 py-3.5">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="museum-caption block text-[#42403C]">Build &amp; Hosting</span>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#111111]">
                    {activeStop.buildNotes}
                  </p>
                  <a
                    href={activeStop.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-index mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#2D3A8C] underline decoration-[#2D3A8C]/40 underline-offset-4 transition-colors hover:text-[#111111]"
                  >
                    <span className="break-all">{activeStop.url}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Clean Unboxed Monospace Index Tags */}
              <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[#111111]/20 pt-4 font-mono-index text-[10.5px] text-[#42403C]">
                {activeStop.tags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-2.5">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span className="uppercase">{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Magazine Issue Stepping Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t-[1.5px] border-[#111111] bg-[#F6F4EF] px-6 py-4 sm:px-9">
              <span className="font-mono-index text-[11px] font-bold tracking-[0.1em] tabular-nums text-[#111111]">
                ENTRY 0{activeIdx + 1} / 0{stops.length}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepStop(-1)}
                  disabled={stops.length <= 1}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepStop(1)}
                  disabled={stops.length <= 1}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#2D3A8C] hover:border-[#2D3A8C] disabled:opacity-40"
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
          className="mt-8 rounded-[2px] border border-[#111111]/45 bg-[#FFFFFF]/90 px-5 py-4 sm:px-7 sm:py-5"
        >
          {/* Mobile collapsible header */}
          <button
            type="button"
            onClick={() => setIsNoteOpenMobile((prev) => !prev)}
            aria-expanded={isNoteOpenMobile}
            className="flex w-full cursor-pointer items-center justify-between gap-3 text-left sm:hidden"
          >
            <span className="font-mono-index text-[10px] font-medium tracking-[0.08em] text-[#42403C]">
              [ note · academic archive &amp; attribution ]
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`h-3.5 w-3.5 shrink-0 text-[#111111] transition-transform duration-200 ${
                isNoteOpenMobile ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Desktop header tag */}
          <p className="font-mono-index hidden text-[10.5px] font-medium tracking-[0.08em] text-[#42403C] sm:block">
            [ note · academic archive &amp; attribution ]
          </p>

          {/* Body & footer (collapsible on mobile, always visible on sm+) */}
          <div className={isNoteOpenMobile ? 'mt-3 block' : 'mt-2.5 hidden sm:block'}>
            <p className="text-[13.5px] leading-[1.72] text-[#42403C]">
              this room archives actual coursework and creative outputs built for Term 1 (A.Y.
              2026–2027) at Mapúa Malayan Digital College (MMDC). this website is a personal
              portfolio and is not officially affiliated with, endorsed by, or maintained by MMDC.
              course codes, prompts, and live builds are showcased strictly for educational and
              portfolio purposes. collaborative projects (MO-HUM080 · Group 5 and MO-SS033 · Group
              2) reflect shared group deliverables and are hosted with respect to all contributing
              teammates. individual reflective work (MO-SS031 · Seven Minutes) is non-clinical and
              stored locally in the browser.
            </p>
            <p className="font-mono-index mt-3 border-t border-[#111111]/15 pt-2.5 text-[11px] leading-relaxed text-[#42403C]">
              for removal, credit updates, or academic inquiries →{' '}
              <button
                type="button"
                onClick={() => onSwitchSection('contact')}
                className="cursor-pointer text-[#111111] underline decoration-[#2D3A8C] underline-offset-4 transition-colors hover:text-[#2D3A8C]"
              >
                contact via the Contact room.
              </button>
            </p>
          </div>
        </aside>

        {/* Booklet Footer: Next Room → Sidequests */}
        <NextRoomFooter currentSection="school" onSwitchSection={onSwitchSection} />
      </div>
    </FullPageShell>
  );
}
