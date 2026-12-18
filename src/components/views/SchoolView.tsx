import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  GraduationCap,
  MapPin,
  Sparkles,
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

type TermFilter = 'All' | 'Term 1' | 'Term 2' | 'Term 3';

const TERM_FILTERS: {
  id: TermFilter;
  label: string;
  tag: string;
  dotColor: string;
  softBg: string;
  softInk: string;
}[] = [
  {
    id: 'All',
    label: 'Full Route',
    tag: 'All 6 Stops',
    dotColor: '#4A337D',
    softBg: 'bg-[#E5DCF7]',
    softInk: 'text-[#4A337D]',
  },
  {
    id: 'Term 1',
    label: 'Term 1',
    tag: 'Foundations',
    dotColor: '#174E6B',
    softBg: 'bg-[#CDE8F5]',
    softInk: 'text-[#174E6B]',
  },
  {
    id: 'Term 2',
    label: 'Term 2',
    tag: 'Systems',
    dotColor: '#5E5806',
    softBg: 'bg-[#F7F6B8]',
    softInk: 'text-[#5E5806]',
  },
  {
    id: 'Term 3',
    label: 'Term 3',
    tag: 'AI Strategy',
    dotColor: '#7B2547',
    softBg: 'bg-[#F9D8E4]',
    softInk: 'text-[#7B2547]',
  },
];

const SKILL_STICKER_STYLES = [
  'bg-[#E5DCF7] text-[#4A337D]',
  'bg-[#CDE8F5] text-[#174E6B]',
  'bg-[#F7F6B8] text-[#5E5806]',
  'bg-[#F9D8E4] text-[#7B2547]',
];

const MILESTONE_BADGE_STYLES = [
  'bg-[#F9D8E4] text-[#7B2547]',
  'bg-[#E5DCF7] text-[#4A337D]',
  'bg-[#F7F6B8] text-[#5E5806]',
];

export function SchoolView({ onBackToRoom, onSwitchSection, isExiting }: SchoolViewProps) {
  const [termFilter, setTermFilter] = useState<TermFilter>('All');
  const [selectedCode, setSelectedCode] = useState<string>(SCHOOL_MMDC_DATA.modules[0].code);

  const visibleStops = useMemo(
    () =>
      termFilter === 'All'
        ? SCHOOL_MMDC_DATA.modules
        : SCHOOL_MMDC_DATA.modules.filter((m) => m.term === termFilter),
    [termFilter],
  );

  const activeIdx = Math.max(
    0,
    visibleStops.findIndex((m) => m.code === selectedCode),
  );
  const activeStop: MmdcModule =
    visibleStops[activeIdx] ?? visibleStops[0] ?? SCHOOL_MMDC_DATA.modules[0];

  const completedCount = SCHOOL_MMDC_DATA.modules.filter((m) => m.status === 'Completed').length;
  const totalCount = SCHOOL_MMDC_DATA.modules.length;
  const progressPct = Math.round((completedCount / Math.max(1, totalCount)) * 100);

  const handleTermChange = (term: TermFilter) => {
    setTermFilter(term);
    const nextList =
      term === 'All'
        ? SCHOOL_MMDC_DATA.modules
        : SCHOOL_MMDC_DATA.modules.filter((m) => m.term === term);
    if (nextList.length > 0 && !nextList.some((m) => m.code === selectedCode)) {
      setSelectedCode(nextList[0].code);
    }
  };

  const stepStop = (delta: -1 | 1) => {
    if (visibleStops.length <= 1) return;
    const next = (activeIdx + delta + visibleStops.length) % visibleStops.length;
    setSelectedCode(visibleStops[next].code);
  };

  return (
    <FullPageShell
      sectionId="school"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
    >
      <div className="mx-auto max-w-[1260px] px-4 pt-24 pb-28 sm:px-8 sm:pt-28">
        {/* Crisp Editorial Academic Route Hero */}
        <section className="relative overflow-hidden rounded-[38px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-7 shadow-[0_24px_64px_-32px_rgba(30,28,26,0.12)] sm:p-10 lg:p-12">
          <div className="relative z-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#E5DCF7] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#4A337D] uppercase">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>[ 03 · mmdc study index ]</span>
                </span>
                <span className="font-mono-index rounded-full bg-[#CDE8F5] px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#174E6B] uppercase">
                  {completedCount}/{totalCount} stops logged
                </span>
              </div>

              <div className="relative mt-4 inline-block">
                <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.015em] text-[#1E1C1A] sm:text-6xl">
                  {SCHOOL_MMDC_DATA.institution}
                </h1>
                <SquiggleAccent variant="underline" className="mt-1 h-4 w-44" />
              </div>

              <p className="mt-2 text-base font-medium text-[#4A337D] sm:text-lg">
                {SCHOOL_MMDC_DATA.program}
              </p>
              <p className="mt-3.5 text-sm leading-[1.82] text-[#1E1C1A]/82 sm:text-[15px]">
                {SCHOOL_MMDC_DATA.overview}
              </p>
            </div>

            {/* Pastel Index Route Progress Card */}
            <div className="w-full max-w-xs rounded-[28px] border border-[#1E1C1A]/8 bg-[#FAF2EE] p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="museum-caption text-[#524B47]">PPC Studio Route</span>
                <span className="font-mono-index font-medium tabular-nums text-[#4A337D]">
                  {progressPct}%
                </span>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#FFFFFF] ring-1 ring-[#1E1C1A]/8">
                <div
                  className="h-full rounded-full bg-[#D94E3B] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#524B47]">
                {SCHOOL_MMDC_DATA.learningModel}
              </p>
            </div>
          </div>
        </section>

        {/* Playful Zine Sticker Index Tabs */}
        <div className="mt-9 mb-7 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Filter academic route by term"
          >
            {TERM_FILTERS.map((tab) => {
              const selected = tab.id === termFilter;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleTermChange(tab.id)}
                  className={`zine-sticker inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    selected
                      ? 'bg-[#1E1C1A] text-[#FFFDFB] -translate-y-0.5'
                      : `${tab.softBg} ${tab.softInk} hover:-translate-y-0.5`
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: tab.dotColor }}
                  />
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono-index hidden text-[10px] tracking-wide uppercase sm:inline ${
                      selected ? 'text-[#FFFDFB]/75' : 'opacity-80'
                    }`}
                  >
                    · {tab.tag}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-index text-[11px] text-[#524B47]">
            PICK A STOP TO INSPECT ITS ARTIFACT →
          </span>
        </div>

        {/* ================================================================ */}
        {/* INTERACTIVE CHECKPOINT ROUTE + ARTIFACT STATION BOARD            */}
        {/* ================================================================ */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* LEFT: Tactile Winding Checkpoint Track */}
          <nav
            aria-label="MMDC module checkpoints"
            className="relative rounded-[36px] bg-[#FFFDFB] p-5 shadow-[0_22px_56px_-28px_rgba(30,28,26,0.13)] ring-1 ring-[#1E1C1A]/6 sm:p-6 lg:col-span-5"
          >
            <div className="mb-4 flex items-center justify-between px-2">
              <span className="museum-caption text-[#524B47]">Checkpoint Index</span>
              <span className="font-mono-index rounded-full bg-[#E5F4FD] px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-[#1C5A85]">
                {visibleStops.length} {visibleStops.length === 1 ? 'STOP' : 'STOPS'}
              </span>
            </div>

            <div className="relative pl-10">
              <svg
                aria-hidden="true"
                viewBox="0 0 32 400"
                preserveAspectRatio="none"
                className="pointer-events-none absolute top-6 bottom-6 left-2 h-[calc(100%-48px)] w-6 overflow-visible"
              >
                <path
                  d="M 16 0 C 26 70, 6 140, 16 205 C 26 270, 6 335, 16 400"
                  fill="none"
                  stroke="#E5B7A3"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
              </svg>

              <div className="space-y-3">
                {visibleStops.map((stop) => {
                  const isActive = stop.code === activeStop.code;
                  const isCompleted = stop.status === 'Completed';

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
                        className={`absolute top-1/2 -left-[34px] flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFFFFF] transition-all duration-300 ${
                          isActive
                            ? 'scale-110 bg-[#DF6B4A] text-[#FFFDFB] shadow-[0_0_0_5px_rgba(223,107,74,0.22)]'
                            : isCompleted
                              ? 'bg-[#543E8E] text-[#FFFDFB]'
                              : 'bg-[#FEF1D2] text-[#7F4D00] ring-1 ring-[#F2B441]/55'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Compass className="h-3.5 w-3.5" />
                        )}
                      </span>

                      <div className="min-w-0">
                        <div className="font-mono-index flex flex-wrap items-center gap-2 text-[10px]">
                          <span
                            className={`font-bold tabular-nums uppercase ${
                              isActive ? 'text-[#F2B441]' : 'text-[#9A3B20]'
                            }`}
                          >
                            STOP {stop.stopNumber}
                          </span>
                          <span className={isActive ? 'text-[#FFFDFB]/72' : 'text-[#524B47]'}>
                            {stop.term} · {stop.code}
                          </span>
                        </div>
                        <p className="mt-1 font-serif text-lg leading-snug">
                          {stop.checkpointTitle}
                        </p>
                        <p
                          className={`mt-0.5 truncate text-xs ${
                            isActive ? 'text-[#FFFDFB]/80' : 'text-[#524B47]'
                          }`}
                        >
                          {stop.artifact}
                        </p>
                      </div>

                      <span
                        className={`font-mono-index shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
                          isActive
                            ? 'bg-[#FFFDFB]/15 text-[#FFFDFB]'
                            : isCompleted
                              ? 'bg-[#E5F4FD] text-[#1C5A85]'
                              : 'bg-[#FEF1D2] text-[#7F4D00]'
                        }`}
                      >
                        {isCompleted ? 'Done' : 'Live'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          {/* RIGHT: Active Checkpoint Artifact & Reflection Station */}
          <article
            key={activeStop.code}
            aria-label={`Checkpoint ${activeStop.stopNumber} — ${activeStop.title}`}
            className="animate-card-settle overflow-hidden rounded-[38px] bg-[#FFFDFB] shadow-[0_28px_72px_-30px_rgba(30,28,26,0.14)] ring-1 ring-[#1E1C1A]/6 lg:col-span-7"
          >
            <div className="p-6 sm:p-9">
              {/* Station Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="zine-sticker font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F0EAFC] px-3.5 py-1 text-[10px] font-bold tracking-[0.08em] text-[#543E8E] uppercase">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Stop {activeStop.stopNumber} · {activeStop.term}
                    </span>
                  </span>
                  <span className="font-mono-index rounded-full bg-[#FAF2EE] px-3 py-1 text-[11px] font-bold tabular-nums text-[#524B47]">
                    {activeStop.code}
                  </span>
                </div>

                <span
                  className={`font-mono-index rounded-full px-3.5 py-1 text-[10px] font-bold tracking-[0.08em] uppercase ${
                    activeStop.status === 'In Progress'
                      ? 'bg-[#DF6B4A] text-[#FFFDFB]'
                      : 'bg-[#E5F4FD] text-[#1C5A85]'
                  }`}
                >
                  {activeStop.status}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#1E1C1A] sm:text-[2.15rem]">
                {activeStop.title}
              </h2>

              {/* Iridescent Halo Outer Wrapper + 100% Un-Tinted Crisp White Artifact Cutout Frame */}
              <div className="iridescent-halo mt-6 rounded-[30px] p-2.5 shadow-[0_18px_40px_-24px_rgba(30,28,26,0.16)]">
                <div className="overflow-hidden rounded-[23px] bg-[#FFFFFF] p-2 ring-1 ring-[#1E1C1A]/8">
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-[17px] bg-[#FFFFFF]">
                    <ExhibitImage
                      src={activeStop.image}
                      alt={activeStop.imageAlt}
                      title={activeStop.artifact}
                      caption={`${activeStop.code} · ${activeStop.term}`}
                      subtitle={activeStop.checkpointTitle}
                      badge={`Stop ${activeStop.stopNumber}`}
                      variant="artifact"
                    />
                  </div>
                </div>
              </div>

              {/* Studio Artifact Highlight Strip */}
              <div className="mt-6 flex items-start gap-3 rounded-[24px] bg-[#FAF2EE] px-5 py-4 ring-1 ring-[#1E1C1A]/5">
                <BookOpen
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DF6B4A]"
                  aria-hidden="true"
                />
                <div>
                  <span className="museum-caption block text-[#524B47]">Delivered Artifact</span>
                  <span className="mt-0.5 block text-sm font-medium text-[#1E1C1A]">
                    {activeStop.artifact}
                  </span>
                </div>
              </div>

              {/* Studio Reflection */}
              <p className="mt-5 text-[15px] leading-[1.82] text-[#1E1C1A]/85">
                {activeStop.studyNote}
              </p>

              {/* Skills Gained Sticker Pills */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {activeStop.skillsGained.map((skill, idx) => (
                  <span
                    key={skill}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium ${
                      SKILL_STICKER_STYLES[idx % SKILL_STICKER_STYLES.length]
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Key Takeaway Quote */}
              <div className="mt-6 flex items-start gap-2.5 border-t border-[#1E1C1A]/8 pt-5">
                <Sparkles
                  className="mt-1 h-4 w-4 shrink-0 text-[#DF6B4A]"
                  aria-hidden="true"
                />
                <p className="font-serif text-lg italic text-[#543E8E]">
                  “{activeStop.takeaway}”
                </p>
              </div>
            </div>

            {/* Checkpoint Route Stepping Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF2EE] px-6 py-4 sm:px-9">
              <span className="font-mono-index text-[11px] font-bold tabular-nums text-[#524B47]">
                STOP 0{activeIdx + 1} / 0{visibleStops.length}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepStop(-1)}
                  disabled={visibleStops.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FFFDFB] px-4 py-2 text-xs font-medium text-[#1E1C1A] shadow-[0_6px_16px_-12px_rgba(30,28,26,0.22)] ring-1 ring-[#1E1C1A]/8 transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev Stop</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepStop(1)}
                  disabled={visibleStops.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-2 text-xs font-medium text-[#FFFDFB] transition-colors hover:bg-[#DF6B4A] disabled:opacity-40"
                >
                  <span>Next Stop</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* MMDC Milestone & Standing Sticker Cards */}
        <section aria-label="MMDC milestones and scholarship notes" className="mt-12">
          <div className="mb-4 flex items-center justify-between px-1">
            <p className="museum-caption text-[#524B47]">Milestones &amp; Recognition</p>
            <span className="font-script text-lg text-[#9A3B20]">honors &amp; highlights</span>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SCHOOL_MMDC_DATA.milestones.map((ms, idx) => (
              <div
                key={ms.title}
                className="rounded-[32px] bg-[#FFFDFB] p-6 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.13)] ring-1 ring-[#1E1C1A]/6 sm:p-7"
              >
                <span
                  className={`zine-sticker font-mono-index inline-flex rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.08em] uppercase ${
                    MILESTONE_BADGE_STYLES[idx % MILESTONE_BADGE_STYLES.length]
                  }`}
                >
                  {ms.label}
                </span>
                <h3 className="mt-4 font-serif text-xl leading-snug text-[#1E1C1A]">
                  {ms.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#524B47]">{ms.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </FullPageShell>
  );
}
