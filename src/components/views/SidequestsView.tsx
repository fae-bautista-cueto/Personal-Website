import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Feather,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import {
  SIDEQUEST_CATEGORIES,
  SIDEQUEST_ENTRIES,
  WRITINGS_ARCHIVE_URL,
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

const COLLECTION_BADGE_STYLES = [
  'bg-[#F9D8E4] text-[#7B2547]',
  'bg-[#CDE8F5] text-[#174E6B]',
  'bg-[#E5DCF7] text-[#4A337D]',
  'bg-[#F7F6B8] text-[#5E5806]',
] as const;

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

  const projectEntries = useMemo(
    () => filtered.filter((entry) => entry.category === 'Projects'),
    [filtered],
  );

  const writingCollections = useMemo(
    () => filtered.filter((entry) => entry.category === 'Writings'),
    [filtered],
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

  const renderProjectCard = (
    entry: SidequestEntry,
    idx: number,
    compact = false,
    isCenter = true,
  ) => {
    return (
      <div className="flex h-full w-full flex-col">
        <CutoutCard
          image={entry.image}
          alt={entry.imageAlt || entry.title}
          pastel={CUTOUT_PASTEL_CYCLE[idx % CUTOUT_PASTEL_CYCLE.length]}
          pattern={CUTOUT_PATTERNS[idx % CUTOUT_PATTERNS.length]}
          indexCode={`0${idx + 1} · ${entry.tag}`}
          title={entry.title}
          caption={entry.excerpt}
          meta={entry.tag}
          compact={compact}
          onOpen={isCenter ? () => openInReader(entry.id) : () => setActiveId(entry.id)}
          className="h-full w-full"
        />
        {entry.url && !compact && (
          <div className="mt-2.5 flex justify-end px-1">
            <a
              href={entry.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-1.5 text-[11px] font-medium text-[#FFFCF8] shadow-[0_10px_24px_-14px_rgba(30,28,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B]"
            >
              <span>Open Live Build</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    );
  };

  const renderWritingCollectionCard = (
    entry: SidequestEntry,
    colIdx: number,
    compact = false,
  ) => {
    const titles = entry.titles ?? [];
    const badgeStyle = COLLECTION_BADGE_STYLES[colIdx % COLLECTION_BADGE_STYLES.length];
    const displayedTitles = compact ? titles.slice(0, 10) : titles;
    const remainingCount = compact ? Math.max(0, titles.length - displayedTitles.length) : 0;

    return (
      <article className="flex h-full w-full flex-col justify-between rounded-[28px] border border-[#1E1C1A]/10 bg-[#FFFFFF] p-6 shadow-[0_18px_44px_-28px_rgba(30,28,26,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_56px_-26px_rgba(30,28,26,0.18)] sm:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-mono-index inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.08em] uppercase ${badgeStyle}`}
            >
              <Feather className="h-3 w-3" aria-hidden="true" />
              <span>0{colIdx + 1} · Collection</span>
            </span>
            <span className="font-mono-index rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] font-medium tabular-nums text-[#524B47]">
              {titles.length} titles
            </span>
          </div>

          <h3 className="mt-4 font-serif text-3xl leading-[1.12] text-[#1E1C1A]">
            {entry.title}
          </h3>

          <ul
            aria-label={`Titles in ${entry.title}`}
            className="mt-5 flex flex-wrap gap-2"
          >
            {displayedTitles.map((pieceTitle) => (
              <li
                key={pieceTitle}
                className="rounded-full bg-[#FAF2EE] px-3.5 py-1.5 text-xs font-medium text-[#1E1C1A] ring-1 ring-[#1E1C1A]/6"
              >
                {pieceTitle}
              </li>
            ))}
            {remainingCount > 0 && (
              <li className="font-mono-index rounded-full bg-[#FFFCF8] px-3 py-1.5 text-[11px] text-[#524B47] ring-1 ring-[#1E1C1A]/10">
                +{remainingCount} more
              </li>
            )}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E1C1A]/8 pt-4">
          <span className="text-xs text-[#524B47]">Full text lives in Notion.</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openInReader(entry.id)}
              className="font-mono-index cursor-pointer rounded-full px-3 py-1 text-[10px] font-medium text-[#524B47] uppercase transition-colors hover:bg-[#FAF2EE] hover:text-[#1E1C1A]"
            >
              Index
            </button>
            <a
              href={WRITINGS_ARCHIVE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#1E1C1A] px-3.5 py-1.5 text-[11px] font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B]"
            >
              <span>Notion</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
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
      <div className="mx-auto max-w-[1260px] overflow-x-clip px-5 pt-22 pb-28 sm:px-8 sm:pt-26">
        {/* Calm Editorial Header */}
        <header className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-index rounded-full bg-[#F9D8E4] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#7B2547] uppercase">
              [ 04 · sidequests ]
            </span>
            <span className="font-mono-index rounded-full bg-[#F7F6B8] px-3 py-1 text-[10px] font-medium tracking-[0.08em] text-[#5E5806] uppercase">
              personal archive
            </span>
          </div>

          <div className="relative mt-3.5 inline-block">
            <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.015em] text-[#1E1C1A] sm:text-6xl lg:text-[4rem]">
              Sidequests &amp; <em className="italic text-[#A63324]">Loose Notes</em>
            </h1>
            <SquiggleAccent variant="loop" className="-mt-1.5 -ml-1 h-8 w-36 sm:w-44" />
          </div>

          <p className="mt-2.5 text-base leading-relaxed text-[#524B47]">
            Personal builds, loose experiments, and writings (prose &amp; poetry).
          </p>
        </header>

        {/* Single-Row Unified Filter Tabs + Presentation Toggle */}
        <div className="mt-7 mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#1E1C1A]/10 pb-5">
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

          <div className="flex flex-wrap items-center gap-2.5">
            {category === 'Writings' && (
              <a
                href={WRITINGS_ARCHIVE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-2 text-xs font-medium text-[#FFFCF8] shadow-[0_10px_24px_-14px_rgba(30,28,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B]"
              >
                <span>Read full archive on Notion</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <div
              className="inline-flex items-center gap-1 rounded-full border border-[#1E1C1A]/10 bg-[#FFFFFF] p-1 shadow-[0_10px_24px_-16px_rgba(30,28,26,0.16)]"
              role="radiogroup"
              aria-label="Gallery presentation mode"
            >
              {(
                [
                  { id: 'grid', label: 'Grid', icon: LayoutGrid },
                  { id: 'fan', label: 'Stack', icon: Layers },
                  { id: 'reader', label: 'Reader', icon: BookOpen },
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
        </div>

        {/* ================================================================ */}
        {/* MODE 1: AIRY EDITORIAL GRID (ZERO OVERLAP)                       */}
        {/* ================================================================ */}
        {mode === 'grid' && (
          <div key={`grid-${category}`} className="space-y-12">
            {/* Personal Projects Grid (4 Live Builds) */}
            {projectEntries.length > 0 && (
              <section aria-label="Personal Projects">
                {category === 'All' && (
                  <div className="mb-5 flex items-center justify-between px-1">
                    <span className="museum-caption text-[#524B47]">Personal Projects</span>
                    <span className="font-mono-index text-[10px] text-[#524B47] uppercase">
                      {projectEntries.length} live builds
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
                  {projectEntries.map((entry, idx) => (
                    <div
                      key={entry.id}
                      style={{ animationDelay: `${idx * 50}ms` }}
                      className="animate-card-settle flex"
                    >
                      {renderProjectCard(entry, idx)}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Unified Writings Section (Prose & Poetry Collections — Titles Only) */}
            {writingCollections.length > 0 && (
              <section aria-label="Writings Archive">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4 rounded-[28px] border border-[#1E1C1A]/8 bg-[#FFFFFF] px-6 py-5 shadow-[0_14px_38px_-26px_rgba(30,28,26,0.12)] sm:px-8">
                  <div>
                    <p className="museum-caption text-[#7B2547]">
                      [ Writings · Prose &amp; Poetry Index ]
                    </p>
                    <h2 className="mt-1.5 font-serif text-3xl leading-tight text-[#1E1C1A]">
                      Four Collections
                    </h2>
                    <p className="mt-1 text-sm text-[#524B47]">
                      Titles indexed below — full text lives in Notion.
                    </p>
                  </div>

                  <a
                    href={WRITINGS_ARCHIVE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2.5 text-xs font-medium text-[#FFFCF8] shadow-[0_12px_28px_-14px_rgba(30,28,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B]"
                  >
                    <span>Read full archive on Notion</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2">
                  {writingCollections.map((entry, colIdx) => (
                    <div
                      key={entry.id}
                      style={{ animationDelay: `${colIdx * 55}ms` }}
                      className="animate-card-settle flex"
                    >
                      {renderWritingCollectionCard(entry, colIdx)}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* MODE 2: SCULPTURAL STACK STAGE                                   */}
        {/* ================================================================ */}
        {mode === 'fan' && (
          <section
            key={`fan-${category}`}
            aria-label="Stack Gallery"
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

                const writingIdx = writingCollections.findIndex((c) => c.id === entry.id);

                return (
                  <div
                    key={entry.id}
                    onClick={() => {
                      if (!isCenter) {
                        setActiveId(entry.id);
                      }
                    }}
                    className="absolute w-[310px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[375px]"
                    style={{
                      zIndex: 30 - absOffset * 6,
                      opacity,
                      pointerEvents: visible ? 'auto' : 'none',
                      transform: `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${rotZ}deg) scale(${scale})`,
                    }}
                  >
                    {entry.category === 'Projects' ? (
                      renderProjectCard(entry, idx, true, isCenter)
                    ) : (
                      <div className="min-h-[450px]">
                        {renderWritingCollectionCard(entry, Math.max(0, writingIdx), true)}
                      </div>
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

              {activeEntry.category === 'Writings' ? (
                <a
                  href={WRITINGS_ARCHIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E1C1A] px-6 py-2.5 text-xs font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B]"
                >
                  <span>Read full archive on Notion</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : activeEntry.url ? (
                <a
                  href={activeEntry.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E1C1A] px-6 py-2.5 text-xs font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B]"
                >
                  <span>Open Live Build</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openInReader(activeEntry.id)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1C1A] px-6 py-2.5 text-xs font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Details</span>
                </button>
              )}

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
            className="animate-card-settle mx-auto max-w-3xl overflow-hidden rounded-[36px] border border-[#1E1C1A]/10 bg-[#FFFFFF] shadow-[0_28px_72px_-32px_rgba(30,28,26,0.18)]"
          >
            {/* Reader Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E1C1A]/8 bg-[#FFFCF8] px-6 py-4 sm:px-9">
              <button
                type="button"
                onClick={() => setMode(lastBrowseMode)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-1.5 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Sidequests</span>
              </button>

              <span className="font-mono-index text-[11px] tabular-nums text-[#524B47]">
                [ 0{activeIdx + 1} / 0{filtered.length} · {activeEntry.category.toUpperCase()} ]
              </span>
            </div>

            {/* Reader Content */}
            <div className="px-6 py-9 sm:px-12 sm:py-12">
              {activeEntry.category === 'Writings' ? (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F9D8E4] px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#7B2547] uppercase">
                        <Feather className="h-3 w-3" aria-hidden="true" />
                        <span>Writings Collection</span>
                      </span>
                      <span className="font-mono-index rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] font-medium tabular-nums text-[#524B47]">
                        {(activeEntry.titles ?? []).length} titles
                      </span>
                    </div>

                    <a
                      href={WRITINGS_ARCHIVE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2 text-xs font-medium text-[#FFFCF8] shadow-[0_12px_26px_-14px_rgba(30,28,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B]"
                    >
                      <span>Read full archive on Notion</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <h2 className="mt-5 font-serif text-4xl leading-[1.08] text-[#1E1C1A] sm:text-5xl">
                    {activeEntry.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#524B47]">
                    Prose &amp; poetry titles indexed below. Full text lives in Notion.
                  </p>

                  <ul
                    aria-label={`All titles in ${activeEntry.title}`}
                    className="mt-8 flex flex-wrap gap-2.5 border-t border-[#1E1C1A]/8 pt-7"
                  >
                    {(activeEntry.titles ?? []).map((pieceTitle) => (
                      <li
                        key={pieceTitle}
                        className="rounded-full bg-[#FAF2EE] px-4 py-2 text-sm font-medium text-[#1E1C1A] ring-1 ring-[#1E1C1A]/6"
                      >
                        {pieceTitle}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#524B47]">
                      <span className="font-mono-index rounded-full bg-[#CDE8F5] px-3 py-1 text-[10px] font-medium text-[#174E6B] uppercase">
                        {activeEntry.category}
                      </span>
                      <span className="font-mono-index rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] font-medium text-[#524B47]">
                        {activeEntry.tag}
                      </span>
                    </div>

                    {activeEntry.url && (
                      <a
                        href={activeEntry.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2 text-xs font-medium text-[#FFFCF8] shadow-[0_12px_26px_-14px_rgba(30,28,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B]"
                      >
                        <span>Visit Live Build</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <h2 className="mt-4 font-serif text-4xl leading-[1.06] text-[#1E1C1A] sm:text-5xl">
                    {activeEntry.title}
                  </h2>

                  <div className="mt-7 rounded-[28px] bg-[#FAF2EE] p-3">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#FFFFFF] p-2 ring-1 ring-[#1E1C1A]/8">
                      <div className="h-full w-full overflow-hidden rounded-[14px] bg-[#FFFFFF]">
                        <ExhibitImage
                          src={activeEntry.image}
                          alt={activeEntry.imageAlt || activeEntry.title}
                          title={activeEntry.title}
                          caption={activeEntry.tag}
                          subtitle="Personal Build"
                          badge={activeEntry.category}
                          variant="artifact"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 space-y-5 border-t border-[#1E1C1A]/8 pt-6">
                    {activeEntry.body.map((paragraph, idx) => (
                      <p key={idx} className="text-[16px] leading-[1.9] text-[#1E1C1A]/90">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {activeEntry.footnote && (
                <p className="mt-9 rounded-[20px] bg-[#FAF2EE] px-5 py-3.5 text-xs italic text-[#524B47]">
                  <span className="font-mono-index mr-2 text-[10px] font-medium not-italic text-[#A63324] uppercase">
                    [ note ]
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
                    aria-label={`View ${item.title}`}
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
