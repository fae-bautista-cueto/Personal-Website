import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Info,
  Layers,
  MapPin,
  Users,
} from 'lucide-react';
import { SCHOOL_MMDC_DATA, type MmdcModule, type SectionId } from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { SquiggleAccent } from '../SquiggleAccent';

interface SchoolViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

const TAG_PILL_STYLES = [
  'bg-[#E5DCF7] text-[#4A337D]',
  'bg-[#CDE8F5] text-[#174E6B]',
  'bg-[#F7F6B8] text-[#5E5806]',
  'bg-[#F9D8E4] text-[#7B2547]',
  'bg-[#F7DDD0] text-[#8C3820]',
];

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
        {/* Crisp Editorial Academic Hero */}
        <section className="relative overflow-hidden rounded-[38px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-7 shadow-[0_24px_64px_-32px_rgba(30,28,26,0.12)] sm:p-10 lg:p-11">
          <div className="relative z-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#E5DCF7] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#4A337D] uppercase">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>[ 03 · mmdc study index ]</span>
                </span>
                <span className="font-mono-index rounded-full bg-[#CDE8F5] px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#174E6B] uppercase">
                  {SCHOOL_MMDC_DATA.termLabel}
                </span>
              </div>

              <div className="relative mt-4 inline-block">
                <h1 className="font-serif text-4xl leading-[1] tracking-[-0.015em] text-[#1E1C1A] sm:text-5xl lg:text-[3.5rem]">
                  {SCHOOL_MMDC_DATA.institution}
                </h1>
                <SquiggleAccent variant="underline" className="mt-1 h-4 w-44" />
              </div>

              <p className="mt-2 text-base font-medium text-[#4A337D] sm:text-lg">
                {SCHOOL_MMDC_DATA.program}
              </p>
              <p className="mt-3 text-sm leading-[1.82] text-[#1E1C1A]/82 sm:text-[15px]">
                {SCHOOL_MMDC_DATA.overview}
              </p>
            </div>

            {/* Grounded Term 1 Output Index Card (No Placeholder Standing or Percentages) */}
            <div className="w-full max-w-xs rounded-[28px] border border-[#1E1C1A]/8 bg-[#FAF2EE] p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="museum-caption text-[#524B47]">Term 1 Outputs</span>
                <span className="font-mono-index font-medium tabular-nums text-[#4A337D]">
                  {stops.length} Live Builds
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {stops.map((stop) => (
                  <button
                    key={stop.code}
                    type="button"
                    onClick={() => setSelectedCode(stop.code)}
                    className={`font-mono-index cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
                      stop.code === activeStop.code
                        ? 'bg-[#1E1C1A] text-[#FFFCF8]'
                        : 'bg-[#FFFFFF] text-[#524B47] ring-1 ring-[#1E1C1A]/8 hover:text-[#1E1C1A]'
                    }`}
                  >
                    {stop.code}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#524B47]">
                {SCHOOL_MMDC_DATA.learningModel}
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* TERM 1 CHECKPOINT ROUTE + ARTIFACT STATION BOARD                 */}
        {/* ================================================================ */}
        <div className="mt-8 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT: Tactile Winding Term 1 Checkpoint Track */}
          <nav
            aria-label="MMDC Term 1 projects"
            className="relative rounded-[36px] bg-[#FFFDFB] p-5 shadow-[0_22px_56px_-28px_rgba(30,28,26,0.13)] ring-1 ring-[#1E1C1A]/6 sm:p-6 lg:col-span-5"
          >
            <div className="mb-4 flex items-center justify-between px-2">
              <span className="museum-caption text-[#524B47]">Term 1 Deliverables</span>
              <span className="font-mono-index rounded-full bg-[#E5F4FD] px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-[#1C5A85]">
                {stops.length} PROJECTS
              </span>
            </div>

            <div className="relative pl-10">
              <svg
                aria-hidden="true"
                viewBox="0 0 32 320"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-6 bottom-6 left-2 h-[calc(100%-48px)] w-6 overflow-visible"
              >
                <path
                  d="M 16 0 C 26 70, 6 140, 16 205 C 26 255, 10 290, 16 320"
                  fill="none"
                  stroke="#E5B7A3"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
              </svg>

              <div className="space-y-3">
                {stops.map((stop) => {
                  const isActive = stop.code === activeStop.code;
                  const isPending = stop.statusTone === 'pending';

                  return (
                    <button
                      key={stop.code}
                      type="button"
                      onClick={() => setSelectedCode(stop.code)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`group relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-[26px] p-4 text-left transition-all duration-300 ${
                        isActive
                          ? 'bg-[#1E1C1A] text-[#FFFDFB] shadow-[0_18px_40px_-20px_rgba(30,28,26,0.48)]'
                          : 'bg-[#FAF2EE] text-[#1E1C1A] hover:-translate-y-0.5 hover:bg-[#F7DDD0]/65'
                      }`}
                    >
                      {/* Tactile Checkpoint Pin on the Path */}
                      <span
                        aria-hidden="true"
                        className={`font-mono-index absolute top-1/2 -left-[34px] flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFFFFF] text-[10px] font-bold transition-all duration-300 ${
                          isActive
                            ? 'scale-110 bg-[#DF6B4A] text-[#FFFDFB] shadow-[0_0_0_5px_rgba(223,107,74,0.22)]'
                            : isPending
                              ? 'bg-[#FEF1D2] text-[#7F4D00] ring-1 ring-[#F2B441]/55'
                              : 'bg-[#543E8E] text-[#FFFDFB]'
                        }`}
                      >
                        {stop.stopNumber}
                      </span>

                      <div className="min-w-0">
                        <div className="font-mono-index flex flex-wrap items-center gap-2 text-[10px]">
                          <span
                            className={`font-bold tabular-nums uppercase ${
                              isActive ? 'text-[#F2B441]' : 'text-[#9A3B20]'
                            }`}
                          >
                            {stop.code}
                          </span>
                          <span className={isActive ? 'text-[#FFFDFB]/72' : 'text-[#524B47]'}>
                            {stop.courseLabel}
                          </span>
                        </div>
                        <p className="mt-1 font-serif text-xl leading-snug">{stop.title}</p>
                        <p
                          className={`font-mono-index mt-1 truncate text-[10px] ${
                            isActive ? 'text-[#FFFDFB]/72' : 'text-[#524B47]'
                          }`}
                        >
                          {stop.urlLabel}
                        </p>
                      </div>

                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? 'text-[#F2B441]' : 'text-[#524B47]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          {/* RIGHT: Active Project Detail Station */}
          <article
            key={activeStop.code}
            aria-label={`${activeStop.title} — ${activeStop.code}`}
            className="animate-card-settle overflow-hidden rounded-[38px] bg-[#FFFDFB] shadow-[0_28px_72px_-30px_rgba(30,28,26,0.14)] ring-1 ring-[#1E1C1A]/6 lg:col-span-7"
          >
            <div className="p-6 sm:p-9">
              {/* Station Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="zine-sticker font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F0EAFC] px-3.5 py-1 text-[10px] font-bold tracking-[0.08em] text-[#543E8E] uppercase">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {activeStop.code} · {activeStop.courseLabel}
                    </span>
                  </span>
                  <span className="font-mono-index rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-[#524B47] uppercase">
                    {activeStop.term}
                  </span>
                </div>

                <span
                  className={`font-mono-index rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.06em] uppercase ${
                    activeStop.statusTone === 'pending'
                      ? 'bg-[#FEF1D2] text-[#7F4D00]'
                      : 'bg-[#E5F4FD] text-[#1C5A85]'
                  }`}
                >
                  {activeStop.statusBadge}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-serif text-3xl leading-tight text-[#1E1C1A] sm:text-[2.25rem]">
                    {activeStop.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#524B47]">
                    {activeStop.roleCourse}
                  </p>
                </div>

                <a
                  href={activeStop.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2.5 text-xs font-medium text-[#FFFCF8] shadow-[0_14px_28px_-14px_rgba(30,28,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#DF6B4A]"
                >
                  <span>Visit Live Build</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Visual Preview Frame (rendered only when a screenshot is provided) */}
              {activeStop.image && (
                <a
                  href={activeStop.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-6 block focus:outline-none"
                >
                  <div className="iridescent-halo rounded-[30px] p-2.5 shadow-[0_18px_40px_-24px_rgba(30,28,26,0.16)] transition-transform duration-300 group-hover:-translate-y-0.5">
                    <div className="overflow-hidden rounded-[23px] bg-[#FFFFFF] p-2 ring-1 ring-[#1E1C1A]/8">
                      <div className="aspect-[16/9] w-full overflow-hidden rounded-[17px] bg-[#FFFFFF]">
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

              {/* Guardrail / Status Notice (e.g., Seven Minutes non-clinical academic reflection) */}
              {activeStop.guardrailNote && (
                <div className="mt-5 flex items-start gap-3 rounded-[24px] border border-[#F2B441]/35 bg-[#FEF1D2]/65 px-5 py-3.5">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7F4D00]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-mono-index block text-[10px] font-bold tracking-[0.08em] text-[#7F4D00] uppercase">
                      Guardrail &amp; Status
                    </span>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5C3A00]">
                      {activeStop.guardrailNote}
                    </p>
                  </div>
                </div>
              )}

              {/* Verified Project Summary */}
              <p className="mt-5 text-[15px] leading-[1.82] text-[#1E1C1A]/88">
                {activeStop.summary}
              </p>

              {/* Verified Structure & Key Elements */}
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#1E1C1A]/85">
                {activeStop.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D94E3B]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Collaborators Block (when applicable) */}
              {activeStop.collaborators && activeStop.collaborators.length > 0 && (
                <div className="mt-5 flex items-start gap-3 rounded-[24px] bg-[#FAF2EE] px-5 py-4 ring-1 ring-[#1E1C1A]/5">
                  <Users
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4A337D]"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="museum-caption block text-[#524B47]">
                      Collaborators (S1103 · Group 2)
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-[#1E1C1A]">
                      {activeStop.collaborators.join(' · ')}
                    </p>
                  </div>
                </div>
              )}

              {/* Build & Hosting Notes */}
              <div className="mt-4 flex items-start gap-3 rounded-[24px] bg-[#FAF2EE] px-5 py-4 ring-1 ring-[#1E1C1A]/5">
                <Layers
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DF6B4A]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="museum-caption block text-[#524B47]">Build &amp; Hosting</span>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#1E1C1A]/88">
                    {activeStop.buildNotes}
                  </p>
                  <a
                    href={activeStop.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-index mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#A63324] underline decoration-[#A63324]/35 underline-offset-4 transition-colors hover:text-[#1E1C1A]"
                  >
                    <span className="break-all">{activeStop.url}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Course & Stack Pills */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {activeStop.tags.map((tag, idx) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium ${
                      TAG_PILL_STYLES[idx % TAG_PILL_STYLES.length]
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Checkpoint Route Stepping Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF2EE] px-6 py-4 sm:px-9">
              <span className="font-mono-index text-[11px] font-bold tabular-nums text-[#524B47]">
                PROJECT 0{activeIdx + 1} / 0{stops.length}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepStop(-1)}
                  disabled={stops.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FFFDFB] px-4 py-2 text-xs font-medium text-[#1E1C1A] shadow-[0_6px_16px_-12px_rgba(30,28,26,0.22)] ring-1 ring-[#1E1C1A]/8 transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepStop(1)}
                  disabled={stops.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-2 text-xs font-medium text-[#FFFDFB] transition-colors hover:bg-[#DF6B4A] disabled:opacity-40"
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
          className="mt-8 rounded-[26px] border border-[#1E1C1A]/10 bg-[#FFFDFB]/90 px-5 py-4 sm:px-7 sm:py-5"
        >
          {/* Mobile collapsible header */}
          <button
            type="button"
            onClick={() => setIsNoteOpenMobile((prev) => !prev)}
            aria-expanded={isNoteOpenMobile}
            className="flex w-full cursor-pointer items-center justify-between gap-3 text-left sm:hidden"
          >
            <span className="font-mono-index text-[10px] font-medium tracking-[0.08em] text-[#524B47]">
              [ note · academic archive &amp; attribution ]
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`h-3.5 w-3.5 shrink-0 text-[#524B47] transition-transform duration-200 ${
                isNoteOpenMobile ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Desktop header tag */}
          <p className="font-mono-index hidden text-[10.5px] font-medium tracking-[0.08em] text-[#524B47] sm:block">
            [ note · academic archive &amp; attribution ]
          </p>

          {/* Body & footer (collapsible on mobile, always visible on sm+) */}
          <div className={isNoteOpenMobile ? 'mt-3 block' : 'mt-2.5 hidden sm:block'}>
            <p className="text-[13.5px] leading-[1.72] text-[#524B47]">
              this room archives actual coursework and creative outputs built for Term 1 (A.Y.
              2026–2027) at Mapúa Malayan Digital College (MMDC). this website is a personal
              portfolio and is not officially affiliated with, endorsed by, or maintained by MMDC.
              course codes, prompts, and live builds are showcased strictly for educational and
              portfolio purposes. collaborative projects (MO-HUM080 · Group 5 and MO-SS033 · Group
              2) reflect shared group deliverables and are hosted with respect to all contributing
              teammates. individual reflective work (MO-SS031 · Seven Minutes) is non-clinical and
              stored locally in the browser.
            </p>
            <p className="font-mono-index mt-3 border-t border-[#1E1C1A]/8 pt-2.5 text-[11px] leading-relaxed text-[#524B47]/85">
              for removal, credit updates, or academic inquiries →{' '}
              <button
                type="button"
                onClick={() => onSwitchSection('contact')}
                className="cursor-pointer text-[#1E1C1A]/85 underline decoration-[#1E1C1A]/25 underline-offset-4 transition-colors hover:text-[#A63324] hover:decoration-[#A63324]"
              >
                contact via the Contact room.
              </button>
            </p>
          </div>
        </aside>
      </div>
    </FullPageShell>
  );
}
