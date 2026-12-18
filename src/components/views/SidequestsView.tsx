import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Disc3,
  Film,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import {
  SIDEQUEST_CATEGORIES,
  SIDEQUEST_ENTRIES,
  type SectionId,
  type SidequestCategory,
  type SidequestEntry,
} from '../../data/exhibitionData';
import { prefersReducedMotion } from '../../three/webglUtils';
import { CutoutCard, type CutoutPastel } from '../CutoutCard';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { SquiggleAccent } from '../SquiggleAccent';

interface SidequestsViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

type GalleryMode = 'grid' | 'fan' | 'reader';

const CUTOUT_PASTEL_CYCLE: CutoutPastel[] = ['sky', 'pink', 'butter', 'lavender', 'peach'];
const CUTOUT_PATTERNS: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];

const PIXEL_EPHEMERA_SLIPS = [
  {
    index: '001',
    code: 'CD-R // TRACK 04',
    quote: '“good taste is just caring slightly too much about the small weird details.”',
    tag: '[ field note ]',
    surface: 'bg-[#F9D8E4]/75',
    tagInk: 'text-[#7B2547]',
  },
  {
    index: '002',
    code: 'TAB_47 // 01:14 AM',
    quote: '“currently automating a 2-minute task for 3 hours out of pure principle.”',
    tag: '[ ops brain ]',
    surface: 'bg-[#F7F6B8]/80',
    tagInk: 'text-[#5E5806]',
  },
  {
    index: '003',
    code: 'IMG_0209.JPG',
    quote: '“42 open tabs, 3 iced coffees, 1 suspiciously clean Notion database.”',
    tag: '[ digicam ]',
    surface: 'bg-[#CDE8F5]/80',
    tagInk: 'text-[#174E6B]',
  },
] as const;

function getPoemOpeningLines(entry: SidequestEntry): string {
  const firstStanza = entry.body[0] ?? entry.excerpt;
  return firstStanza.split('\n').slice(0, 3).join('\n');
}

export function SidequestsView({
  onBackToRoom,
  onSwitchSection,
  isExiting,
}: SidequestsViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [category, setCategory] = useState<SidequestCategory>('All');
  const [mode, setMode] = useState<GalleryMode>('grid');
  const [lastBrowseMode, setLastBrowseMode] = useState<'grid' | 'fan'>('grid');
  const [activeId, setActiveId] = useState<string>(SIDEQUEST_ENTRIES[0].id);

  const filtered = useMemo(
    () =>
      category === 'All'
        ? SIDEQUEST_ENTRIES
        : SIDEQUEST_ENTRIES.filter((entry) => entry.category === category),
    [category],
  );

  const activeIdx = Math.max(
    0,
    filtered.findIndex((entry) => entry.id === activeId),
  );
  const activeEntry: SidequestEntry = filtered[activeIdx] ?? filtered[0] ?? SIDEQUEST_ENTRIES[0];

  const scrollTop = useCallback(() => {
    scrollRef.current?.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const stepActive = useCallback(
    (delta: -1 | 1) => {
      if (filtered.length <= 1) return;
      const next = (activeIdx + delta + filtered.length) % filtered.length;
      setActiveId(filtered[next].id);
      if (mode === 'reader') {
        scrollTop();
      }
    },
    [activeIdx, filtered, mode, scrollTop],
  );

  const openInReader = useCallback(
    (id: string) => {
      if (mode !== 'reader') {
        setLastBrowseMode(mode);
      }
      setActiveId(id);
      setMode('reader');
      scrollTop();
    },
    [mode, scrollTop],
  );

  const handleModeChange = (nextMode: GalleryMode) => {
    if (nextMode === 'grid' || nextMode === 'fan') {
      setLastBrowseMode(nextMode);
    }
    setMode(nextMode);
  };

  const handleCategoryChange = (nextCat: SidequestCategory) => {
    setCategory(nextCat);
    const nextList =
      nextCat === 'All'
        ? SIDEQUEST_ENTRIES
        : SIDEQUEST_ENTRIES.filter((entry) => entry.category === nextCat);
    if (nextList.length > 0 && !nextList.some((e) => e.id === activeId)) {
      setActiveId(nextList[0].id);
    }
  };

  // Keyboard navigation: Escape exits Reader back to browse mode; Left/Right steps in Fan or Reader
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mode === 'reader') {
        e.stopImmediatePropagation();
        setMode(lastBrowseMode);
        return;
      }

      if (mode === 'fan' || mode === 'reader') {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepActive(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepActive(-1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [mode, lastBrowseMode, stepActive]);

  const renderNonProjectCard = (entry: SidequestEntry) => {
    if (entry.category === 'Poetry') {
      return (
        <button
          type="button"
          onClick={() => openInReader(entry.id)}
          className="group flex h-full w-full cursor-pointer flex-col items-center justify-between rounded-[28px] border border-[#1E1C1A]/10 bg-gradient-to-b from-[#FFFFFF] via-[#FFFCF8] to-[#F9D8E4]/45 px-6 py-8 text-center shadow-[0_18px_44px_-28px_rgba(30,28,26,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_58px_-26px_rgba(30,28,26,0.22)]"
        >
          <span className="font-mono-index rounded-full bg-[#E5DCF7] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#4A337D] uppercase">
            [ verse · {entry.year} ]
          </span>

          <div className="my-7 max-w-[26ch]">
            <h2 className="font-serif text-3xl leading-[1.08] text-[#1E1C1A] transition-colors group-hover:text-[#A63324]">
              {entry.title}
            </h2>
            <span
              aria-hidden="true"
              className="mx-auto my-4 block h-[1.5px] w-10 rounded-full bg-[#D94E3B]"
            />
            <p className="whitespace-pre-line font-serif text-[17px] leading-[1.9] italic text-[#1E1C1A]/88">
              {getPoemOpeningLines(entry)}
            </p>
          </div>

          <span className="font-mono-index text-[11px] font-medium text-[#7B2547] uppercase transition-colors group-hover:text-[#1E1C1A]">
            open in reader ↗
          </span>
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={() => openInReader(entry.id)}
        className="group flex h-full w-full cursor-pointer flex-col justify-between rounded-[28px] border border-[#1E1C1A]/10 bg-[#FFFFFF] p-6 text-left shadow-[0_18px_44px_-28px_rgba(30,28,26,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_58px_-26px_rgba(30,28,26,0.22)]"
      >
        <div>
          <div className="mb-4 flex items-center justify-between border-b border-dashed border-[#1E1C1A]/15 pb-3">
            <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#CDE8F5] px-3 py-1 text-[10px] font-medium tracking-[0.08em] text-[#174E6B] uppercase">
              <Film className="h-3 w-3" aria-hidden="true" />
              <span>Prose</span>
            </span>
            <span className="font-mono-index text-[10px] text-[#524B47]">{entry.readTime}</span>
          </div>

          <h2 className="mt-4 font-serif text-[1.9rem] leading-[1.1] text-[#1E1C1A] transition-colors group-hover:text-[#A63324]">
            {entry.title}
          </h2>
          <p className="mt-4 line-clamp-3 text-sm leading-[1.8] text-[#524B47]">{entry.excerpt}</p>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[#1E1C1A]/8 pt-4 text-[11px] text-[#524B47]">
          <span className="font-mono-index text-[10px] uppercase">
            {entry.medium} · <span className="tabular-nums">{entry.year}</span>
          </span>
          <span className="font-mono-index text-[10px] font-medium text-[#1E1C1A] uppercase transition-colors group-hover:text-[#D94E3B]">
            Read ↗
          </span>
        </div>
      </button>
    );
  };

  return (
    <FullPageShell
      sectionId="sidequests"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
      scrollContainerRef={scrollRef}
    >
      <div className="mx-auto max-w-[1260px] overflow-x-clip px-5 pt-28 pb-28 sm:px-8 sm:pt-32">
        {/* Mobjournal + Pixxel + Tearoom Scrapbook Header */}
        <header className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-index rounded-full bg-[#F9D8E4] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#7B2547] uppercase">
              [ 04 · sidequests &amp; scrapbook ]
            </span>
            <span className="font-mono-index rounded-full bg-[#F7F6B8] px-3 py-1 text-[10px] font-medium tracking-[0.08em] text-[#5E5806] uppercase">
              [ cut out ] interactive
            </span>
          </div>

          <div className="relative mt-3.5 inline-block">
            <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.015em] text-[#1E1C1A] sm:text-6xl lg:text-[4.2rem]">
              Sidequests &amp; <em className="italic text-[#A63324]">Loose Notes</em>
            </h1>
            <SquiggleAccent variant="loop" className="-mt-1.5 -ml-1 h-8 w-36 sm:w-44" />
          </div>

          <p className="mt-2.5 text-base leading-relaxed text-[#524B47]">
            Personal builds, digicam ephemera, star cut-out pairings, prose, and poetry.
          </p>
        </header>

        {/* Pixxel-Style Digicam Ephemera Slips (hidden in Clean Reader so reading stays focused) */}
        {mode !== 'reader' && (
          <div
            aria-label="Digicam ephemera slips"
            className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            {PIXEL_EPHEMERA_SLIPS.map((slip) => (
              <div
                key={slip.code}
                className={`relative overflow-hidden rounded-[24px] border border-[#1E1C1A]/10 p-4.5 shadow-[0_14px_34px_-24px_rgba(30,28,26,0.16)] ${slip.surface}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-index text-[10px] font-medium tracking-[0.08em] uppercase ${slip.tagInk}`}
                  >
                    {slip.index} · {slip.code}
                  </span>
                  <span className="cd-disc-sheen inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#1E1C1A]/15">
                    <Disc3 className="h-3 w-3 text-[#1E1C1A]/55" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2.5 font-serif text-[18px] leading-snug text-[#1E1C1A]">
                  {slip.quote}
                </p>
                <span className={`font-mono-index mt-2 block text-[10px] ${slip.tagInk}`}>
                  {slip.tag}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Single-Row Category Pills + Clean Reader Toggle */}
        <div className="mt-9 mb-11 flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1C1A]/10 pb-6">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter sidequests by type"
          >
            {SIDEQUEST_CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[#1E1C1A] text-[#FFFCF8] shadow-[0_10px_24px_-12px_rgba(30,28,26,0.45)]'
                      : 'border border-[#1E1C1A]/10 bg-[#FFFFFF] text-[#524B47] hover:bg-[#F9D8E4]/55 hover:text-[#1E1C1A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-full border border-[#1E1C1A]/10 bg-[#FFFFFF] p-1 shadow-[0_10px_24px_-16px_rgba(30,28,26,0.16)]"
            role="radiogroup"
            aria-label="Gallery presentation mode"
          >
            {(
              [
                { id: 'grid', label: 'Scrapbook', icon: LayoutGrid },
                { id: 'fan', label: 'Stack', icon: Layers },
                { id: 'reader', label: 'Clean Reader', icon: BookOpen },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const selected = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleModeChange(item.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    selected
                      ? 'bg-[#D94E3B] text-[#FFFCF8]'
                      : 'text-[#524B47] hover:text-[#1E1C1A]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================================================================ */}
        {/* MODE 1: SCRAPBOOK GRID WITH TEAROOM STAR CUTOUTCARD PAIRINGS     */}
        {/* ================================================================ */}
        {mode === 'grid' && (
          <div
            key={`grid-${category}`}
            className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((entry, idx) => {
              if (entry.category === 'Projects') {
                return (
                  <div
                    key={entry.id}
                    style={{ animationDelay: `${idx * 50}ms` }}
                    className="animate-card-settle flex"
                  >
                    <CutoutCard
                      image={entry.image}
                      alt={entry.imageAlt || entry.title}
                      pastel={CUTOUT_PASTEL_CYCLE[idx % CUTOUT_PASTEL_CYCLE.length]}
                      pattern={CUTOUT_PATTERNS[idx % CUTOUT_PATTERNS.length]}
                      indexCode={`0${idx + 1} · ${entry.year}`}
                      title={entry.title}
                      caption={entry.excerpt}
                      meta={entry.medium}
                      onOpen={() => openInReader(entry.id)}
                      className="w-full"
                    />
                  </div>
                );
              }

              return (
                <div
                  key={entry.id}
                  style={{ animationDelay: `${idx * 50}ms` }}
                  className="animate-card-settle flex"
                >
                  {renderNonProjectCard(entry)}
                </div>
              );
            })}
          </div>
        )}

        {/* ================================================================ */}
        {/* MODE 2: SCULPTURAL STACK STAGE                                   */}
        {/* ================================================================ */}
        {mode === 'fan' && (
          <section
            key={`fan-${category}`}
            aria-label="Stack Scrapbook Gallery"
            className="animate-card-settle flex flex-col items-center"
          >
            <div className="relative flex h-[545px] w-full items-center justify-center sm:h-[580px]">
              {filtered.map((entry, idx) => {
                const len = filtered.length;
                let offset = idx - activeIdx;
                if (len > 2) {
                  if (offset > Math.floor(len / 2)) offset -= len;
                  if (offset < -Math.floor(len / 2)) offset += len;
                }

                const absOffset = Math.abs(offset);
                const visible = absOffset <= 2;
                const isCenter = offset === 0;

                const shiftX = offset * 185;
                const shiftY = absOffset * 18;
                const rotZ = offset * 6;
                const scale = isCenter ? 1 : absOffset === 1 ? 0.9 : 0.81;
                const opacity = !visible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.88 : 0.5;

                return (
                  <div
                    key={entry.id}
                    onClick={() => {
                      if (!isCenter) {
                        setActiveId(entry.id);
                      }
                    }}
                    className="absolute w-[310px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[365px]"
                    style={{
                      zIndex: 30 - absOffset * 6,
                      opacity,
                      pointerEvents: visible ? 'auto' : 'none',
                      transform: `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${rotZ}deg) scale(${scale})`,
                    }}
                  >
                    {entry.category === 'Projects' ? (
                      <CutoutCard
                        image={entry.image}
                        alt={entry.imageAlt || entry.title}
                        pastel={CUTOUT_PASTEL_CYCLE[idx % CUTOUT_PASTEL_CYCLE.length]}
                        pattern={CUTOUT_PATTERNS[idx % CUTOUT_PATTERNS.length]}
                        indexCode={`0${idx + 1} · ${entry.year}`}
                        title={entry.title}
                        caption={entry.excerpt}
                        meta={entry.medium}
                        compact
                        onOpen={isCenter ? () => openInReader(entry.id) : () => setActiveId(entry.id)}
                      />
                    ) : (
                      <div className="h-[465px]">{renderNonProjectCard(entry)}</div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Stack Navigation Pill Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => stepActive(-1)}
                disabled={filtered.length <= 1}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8] disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => openInReader(activeEntry.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1C1A] px-6 py-2.5 text-xs font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B]"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Clean Reader</span>
              </button>

              <button
                type="button"
                onClick={() => stepActive(1)}
                disabled={filtered.length <= 1}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8] disabled:opacity-40"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-mono-index mt-4 text-[11px] tabular-nums text-[#524B47]">
              [ 0{activeIdx + 1} / 0{filtered.length} · click side cards or use ← / → ]
            </p>
          </section>
        )}

        {/* ================================================================ */}
        {/* MODE 3: CLEAN, HIGH-LEGIBILITY EDITORIAL READER                  */}
        {/* ================================================================ */}
        {mode === 'reader' && (
          <article
            key={`reader-${activeEntry.id}`}
            aria-label={activeEntry.title}
            className={`animate-card-settle mx-auto overflow-hidden rounded-[36px] border border-[#1E1C1A]/10 bg-[#FFFFFF] shadow-[0_28px_72px_-32px_rgba(30,28,26,0.18)] ${
              activeEntry.category === 'Projects' ? 'max-w-4xl' : 'max-w-2xl'
            }`}
          >
            {/* Reader Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E1C1A]/8 bg-[#FFFCF8] px-6 py-4 sm:px-9">
              <button
                type="button"
                onClick={() => setMode(lastBrowseMode)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-1.5 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Scrapbook</span>
              </button>

              <span className="font-mono-index text-[11px] tabular-nums text-[#524B47]">
                [ 0{activeIdx + 1} / 0{filtered.length} · {activeEntry.category.toUpperCase()} ]
              </span>
            </div>

            {/* Reader Typography & Un-tinted Visual Plate */}
            <div className="px-6 py-9 sm:px-12 sm:py-12">
              {activeEntry.category === 'Poetry' ? (
                <div className="mx-auto max-w-lg text-center">
                  <span className="font-mono-index rounded-full bg-[#E5DCF7] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#4A337D] uppercase">
                    {activeEntry.medium} · {activeEntry.year}
                  </span>
                  <h2 className="mt-5 font-serif text-4xl leading-tight text-[#1E1C1A] sm:text-5xl">
                    {activeEntry.title}
                  </h2>
                  <p className="mt-3 text-sm italic text-[#524B47]">{activeEntry.excerpt}</p>

                  <div
                    className="mx-auto my-8 h-[1.5px] w-14 rounded-full bg-[#D94E3B]"
                    aria-hidden="true"
                  />

                  <div className="space-y-8">
                    {activeEntry.body.map((stanza, idx) => (
                      <p
                        key={idx}
                        className="whitespace-pre-line font-serif text-[1.3rem] leading-[1.95] italic text-[#1E1C1A]"
                      >
                        {stanza}
                      </p>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#524B47]">
                    <span className="font-mono-index rounded-full bg-[#CDE8F5] px-3 py-1 text-[10px] font-medium text-[#174E6B] uppercase">
                      {activeEntry.category}
                    </span>
                    <span className="font-mono-index text-[11px]">{activeEntry.medium}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeEntry.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-index tabular-nums">{activeEntry.year}</span>
                  </div>

                  <h2 className="mt-4 font-serif text-4xl leading-[1.06] text-[#1E1C1A] sm:text-5xl">
                    {activeEntry.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#524B47]">
                    {activeEntry.excerpt}
                  </p>

                  {activeEntry.category === 'Projects' && (
                    <div className="mt-8 rounded-[28px] bg-[#FAF2EE] p-3">
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#FFFFFF] p-2 ring-1 ring-[#1E1C1A]/8">
                        <div className="h-full w-full overflow-hidden rounded-[14px] bg-[#FFFFFF]">
                          <ExhibitImage
                            src={activeEntry.image}
                            alt={activeEntry.imageAlt || activeEntry.title}
                            title={activeEntry.title}
                            caption={activeEntry.medium}
                            subtitle={activeEntry.readTime}
                            badge={activeEntry.year}
                            variant="artifact"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-8 space-y-5 border-t border-[#1E1C1A]/8 pt-7">
                    {activeEntry.body.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className={`text-[16px] leading-[1.9] text-[#1E1C1A]/90 ${
                          idx === 0 ? 'editorial-dropcap' : ''
                        }`}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {activeEntry.footnote && (
                <p className="mt-10 rounded-[20px] bg-[#FAF2EE] px-5 py-3.5 text-xs italic text-[#524B47]">
                  <span className="font-mono-index mr-2 text-[10px] font-medium not-italic text-[#A63324] uppercase">
                    [ p.s. ]
                  </span>
                  {activeEntry.footnote}
                </p>
              )}
            </div>

            {/* Reader Stepping Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E1C1A]/8 bg-[#FFFCF8] px-6 py-4 sm:px-9">
              <div className="flex flex-wrap items-center gap-1.5">
                {filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Read ${item.title}`}
                    onClick={() => {
                      setActiveId(item.id);
                      scrollTop();
                    }}
                    className={`h-2.5 cursor-pointer rounded-full transition-all ${
                      item.id === activeEntry.id
                        ? 'w-7 bg-[#D94E3B]'
                        : 'w-2.5 bg-[#1E1C1A]/20 hover:bg-[#1E1C1A]/45'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepActive(-1)}
                  disabled={filtered.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepActive(1)}
                  disabled={filtered.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-2 text-xs font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B] disabled:opacity-40"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}
      </div>
    </FullPageShell>
  );
}
