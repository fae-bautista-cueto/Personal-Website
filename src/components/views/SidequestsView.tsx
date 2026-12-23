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
  getAllWritingPieces,
  getCollectionPieces,
  SIDEQUEST_CATEGORIES,
  SIDEQUEST_ENTRIES,
  WRITINGS_ARCHIVE_URL,
  type SectionId,
  type SidequestCategory,
  type SidequestEntry,
  type WritingPiece,
} from '../../data/exhibitionData';
import { prefersReducedMotion } from '../../three/webglUtils';
import { CutoutCard, type CutoutPastel } from '../CutoutCard';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { SquiggleAccent } from '../SquiggleAccent';
import { TinyInternetGiftsArtifact } from '../TinyInternetGiftsArtifact';

const ALL_WRITING_PIECES = getAllWritingPieces();
const FEATURED_STUDIO_ID = 'tiny-internet-gifts';

function readShowcaseFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'sidequests' && parts.length === 2 && parts[1] === FEATURED_STUDIO_ID) {
    return FEATURED_STUDIO_ID;
  }
  return null;
}

function readPoemFromHash(): { collectionId: string; slug: string } | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'sidequests' && parts.length >= 3) {
    const collectionId = parts[1];
    const slug = parts[2];
    const exists = ALL_WRITING_PIECES.some(
      (p) => p.collectionId === collectionId && p.slug === slug,
    );
    if (exists) {
      return { collectionId, slug };
    }
  }
  return null;
}

function writeSidequestsSubHash(subPath: string | null) {
  if (typeof window === 'undefined') return;
  const nextHash = subPath ? `#/sidequests/${subPath}` : '#/sidequests';
  if (window.location.hash !== nextHash) {
    window.history.replaceState(null, '', nextHash);
  }
}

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
  const [activeShowcaseId, setActiveShowcaseId] = useState<string | null>(() =>
    readShowcaseFromHash(),
  );
  const [activePoemKey, setActivePoemKey] = useState<{
    collectionId: string;
    slug: string;
  } | null>(() => readPoemFromHash());

  const activeShowcaseEntry: SidequestEntry | null = useMemo(() => {
    if (!activeShowcaseId) return null;
    return SIDEQUEST_ENTRIES.find((e) => e.id === activeShowcaseId) ?? null;
  }, [activeShowcaseId]);

  const originKeepsakeEntries = useMemo(
    () =>
      SIDEQUEST_ENTRIES.filter(
        (e) =>
          e.id === 'holiday-keepsake-microsite' || e.id === 'birthday-keepsake-microsite',
      ),
    [],
  );

  const activePoem: WritingPiece | null = useMemo(() => {
    if (!activePoemKey) return null;
    return (
      ALL_WRITING_PIECES.find(
        (p) =>
          p.collectionId === activePoemKey.collectionId && p.slug === activePoemKey.slug,
      ) ?? null
    );
  }, [activePoemKey]);

  const activePoemCollectionPieces = useMemo(() => {
    if (!activePoem) return [];
    const col = SIDEQUEST_ENTRIES.find((e) => e.id === activePoem.collectionId);
    return col ? getCollectionPieces(col) : [];
  }, [activePoem]);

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

  const featuredProjects = useMemo(
    () => projectEntries.filter((entry) => Boolean(entry.featured)),
    [projectEntries],
  );

  const companionProjects = useMemo(
    () => projectEntries.filter((entry) => !entry.featured),
    [projectEntries],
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

  const openShowcasePage = useCallback(
    (entryId: string) => {
      setActivePoemKey(null);
      setActiveShowcaseId(entryId);
      writeSidequestsSubHash(entryId);
      scrollTop();
    },
    [scrollTop],
  );

  const closeShowcasePage = useCallback(() => {
    setActiveShowcaseId(null);
    writeSidequestsSubHash(null);
    scrollTop();
  }, [scrollTop]);

  const openPoemPage = useCallback(
    (collectionId: string, slug: string) => {
      const next = { collectionId, slug };
      setActiveShowcaseId(null);
      setActivePoemKey(next);
      writeSidequestsSubHash(`${collectionId}/${slug}`);
      scrollTop();
    },
    [scrollTop],
  );

  const closePoemPage = useCallback(() => {
    setActivePoemKey(null);
    writeSidequestsSubHash(null);
    scrollTop();
  }, [scrollTop]);

  const stepPoem = useCallback(
    (delta: -1 | 1) => {
      if (!activePoem || activePoemCollectionPieces.length <= 1) return;
      const curIdx = activePoemCollectionPieces.findIndex((p) => p.slug === activePoem.slug);
      if (curIdx < 0) return;
      const next =
        activePoemCollectionPieces[
          (curIdx + delta + activePoemCollectionPieces.length) %
            activePoemCollectionPieces.length
        ];
      openPoemPage(next.collectionId, next.slug);
    },
    [activePoem, activePoemCollectionPieces, openPoemPage],
  );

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

  // Sync direct hash changes when navigating directly to a poem or studio showcase URL
  useEffect(() => {
    const onHashChange = () => {
      setActiveShowcaseId(readShowcaseFromHash());
      setActivePoemKey(readPoemFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keyboard navigation: Escape exits Showcase, Poem Page, or Reader; Left/Right steps pieces or entries
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeShowcaseEntry) {
        if (e.key === 'Escape') {
          e.stopImmediatePropagation();
          closeShowcasePage();
        }
        return;
      }

      if (activePoem) {
        if (e.key === 'Escape') {
          e.stopImmediatePropagation();
          closePoemPage();
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepPoem(1);
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepPoem(-1);
          return;
        }
        return;
      }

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
  }, [
    activeShowcaseEntry,
    closeShowcasePage,
    activePoem,
    closePoemPage,
    stepPoem,
    mode,
    lastBrowseMode,
    stepActive,
  ]);

  const renderProjectCard = (
    entry: SidequestEntry,
    idx: number,
    compact = false,
    isCenter = true,
  ) => {
    const badgeStyle = COLLECTION_BADGE_STYLES[idx % COLLECTION_BADGE_STYLES.length];
    const domainLabel = entry.url ? entry.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';

    if (entry.image) {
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
    }

    return (
      <article
        onClick={isCenter ? undefined : () => setActiveId(entry.id)}
        className={`flex h-full w-full flex-col justify-between rounded-[28px] border border-[#1E1C1A]/10 bg-[#FFFFFF] p-6 shadow-[0_18px_44px_-28px_rgba(30,28,26,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_56px_-26px_rgba(30,28,26,0.2)] ${
          compact ? 'min-h-[340px]' : ''
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-mono-index inline-flex items-center rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.08em] uppercase ${badgeStyle}`}
            >
              0{idx + 1} · {entry.tag}
            </span>
          </div>

          <h3 className="mt-4 font-serif text-2xl leading-[1.14] text-[#1E1C1A] sm:text-[1.7rem]">
            {entry.title}
          </h3>

          <p className="mt-3 text-xs leading-[1.75] text-[#524B47]">{entry.excerpt}</p>

          {domainLabel && (
            <p className="font-mono-index mt-4 truncate rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] text-[#524B47]">
              {domainLabel}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#1E1C1A]/8 pt-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (isCenter) {
                openInReader(entry.id);
              } else {
                setActiveId(entry.id);
              }
            }}
            className="font-mono-index cursor-pointer rounded-full px-3 py-1.5 text-[10px] font-medium text-[#524B47] uppercase transition-colors hover:bg-[#FAF2EE] hover:text-[#1E1C1A]"
          >
            Details
          </button>

          {entry.url && (
            <a
              href={entry.url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-1.5 text-[11px] font-medium text-[#FFFCF8] shadow-[0_10px_24px_-14px_rgba(30,28,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B]"
            >
              <span>Open Live</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </article>
    );
  };

  const renderWritingCollectionCard = (
    entry: SidequestEntry,
    colIdx: number,
    compact = false,
  ) => {
    const pieces = getCollectionPieces(entry);
    const badgeStyle = COLLECTION_BADGE_STYLES[colIdx % COLLECTION_BADGE_STYLES.length];
    const displayedPieces = compact ? pieces.slice(0, 10) : pieces;
    const remainingCount = compact ? Math.max(0, pieces.length - displayedPieces.length) : 0;
    const publishedCount = pieces.filter((p) => Boolean(p.stanzas?.length)).length;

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
              {pieces.length} pages
            </span>
          </div>

          <h3 className="mt-4 font-serif text-3xl leading-[1.12] text-[#1E1C1A]">
            {entry.title}
          </h3>

          <ul
            aria-label={`Pieces in ${entry.title}`}
            className="mt-5 flex flex-wrap gap-2"
          >
            {displayedPieces.map((piece) => {
              const hasFullText = Boolean(piece.stanzas?.length);
              return (
                <li key={piece.slug}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openPoemPage(piece.collectionId, piece.slug);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all hover:-translate-y-0.5 ${
                      hasFullText
                        ? 'bg-[#F9D8E4]/75 text-[#5D1B35] ring-1 ring-[#7B2547]/20 hover:bg-[#1E1C1A] hover:text-[#FFFCF8]'
                        : 'bg-[#FAF2EE] text-[#1E1C1A] ring-1 ring-[#1E1C1A]/8 hover:bg-[#1E1C1A] hover:text-[#FFFCF8]'
                    }`}
                  >
                    {hasFullText && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#D94E3B]"
                      />
                    )}
                    <span>{piece.title}</span>
                  </button>
                </li>
              );
            })}
            {remainingCount > 0 && (
              <li>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openInReader(entry.id);
                  }}
                  className="font-mono-index cursor-pointer rounded-full bg-[#FFFCF8] px-3 py-1.5 text-[11px] text-[#524B47] ring-1 ring-[#1E1C1A]/10 transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8]"
                >
                  +{remainingCount} more
                </button>
              </li>
            )}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E1C1A]/8 pt-4">
          <span className="text-xs text-[#524B47]">
            {publishedCount > 0
              ? `${publishedCount} full text in gallery · click any title`
              : 'Click any title to open its page'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openInReader(entry.id);
              }}
              className="font-mono-index cursor-pointer rounded-full px-3 py-1 text-[10px] font-medium text-[#524B47] uppercase transition-colors hover:bg-[#FAF2EE] hover:text-[#1E1C1A]"
            >
              Index
            </button>
            <a
              href={WRITINGS_ARCHIVE_URL}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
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
        {/* ================================================================ */}
        {/* DEDICATED FEATURED STUDIO SHOWCASE (TINY INTERNET GIFTS)         */}
        {/* ================================================================ */}
        {activeShowcaseEntry ? (
          <div
            key={`showcase-${activeShowcaseEntry.id}`}
            className="animate-card-settle mx-auto max-w-5xl space-y-8"
          >
            {/* Top Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={closeShowcasePage}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#1E1C1A] shadow-[0_8px_22px_-16px_rgba(30,28,26,0.2)] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Writings &amp; Sidequests</span>
              </button>

              <span className="font-mono-index rounded-full bg-[#F9D8E4]/80 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.08em] text-[#7B2547] uppercase">
                Featured Studio Showcase · PH ↔ FI
              </span>
            </div>

            {/* Framed Postcard & Ticket Display Artifact */}
            <TinyInternetGiftsArtifact entry={activeShowcaseEntry} variant="showcase" />

            {/* Studio Story & Origin Keepsake Microsites */}
            <section className="rounded-[34px] border border-[#1E1C1A]/10 bg-[#FFFFFF] p-7 shadow-[0_22px_56px_-30px_rgba(30,28,26,0.14)] sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="museum-caption text-[#7B2547]">[ Origin Archive · PH ↔ FI ]</p>
                  <h2 className="mt-1.5 font-serif text-3xl text-[#1E1C1A]">
                    From Personal Keepsakes to a Boutique Studio
                  </h2>
                </div>
                <span className="font-mono-index text-[10px] text-[#524B47] uppercase">
                  Manila ↔ Helsinki
                </span>
              </div>

              <div className="mt-4 max-w-3xl space-y-3 text-sm leading-[1.82] text-[#524B47]">
                {activeShowcaseEntry.body.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              {originKeepsakeEntries.length > 0 && (
                <div className="mt-7 border-t border-[#1E1C1A]/8 pt-6">
                  <p className="font-mono-index text-[10px] font-semibold tracking-[0.1em] text-[#524B47] uppercase">
                    Early Keepsake Prototypes in This Room
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {originKeepsakeEntries.map((origin) => (
                      <div
                        key={origin.id}
                        className="flex flex-col justify-between rounded-[24px] border border-[#1E1C1A]/8 bg-[#FAF2EE]/75 p-5"
                      >
                        <div>
                          <span className="font-mono-index rounded-full bg-[#FFFFFF] px-2.5 py-0.5 text-[10px] font-medium text-[#7B2547] ring-1 ring-[#1E1C1A]/8">
                            {origin.tag}
                          </span>
                          <h3 className="mt-3 font-serif text-2xl text-[#1E1C1A]">
                            {origin.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#524B47]">
                            {origin.excerpt}
                          </p>
                        </div>

                        {origin.url && (
                          <div className="mt-4 flex justify-end">
                            <a
                              href={origin.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-1.5 text-[11px] font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B]"
                            >
                              <span>Open Live Keepsake</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        ) : activePoem ? (
          <article
            key={`poem-${activePoem.collectionId}-${activePoem.slug}`}
            aria-label={activePoem.title}
            className="animate-card-settle mx-auto max-w-2xl"
          >
            {/* Top Navigation Bar */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={closePoemPage}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#1E1C1A] shadow-[0_8px_22px_-16px_rgba(30,28,26,0.2)] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Writings &amp; Sidequests</span>
              </button>

              <span className="font-mono-index rounded-full bg-[#FAF2EE] px-3.5 py-1.5 text-[10px] font-medium tabular-nums text-[#524B47] uppercase">
                {String(activePoem.indexInCollection + 1).padStart(2, '0')} /{' '}
                {String(activePoem.totalInCollection).padStart(2, '0')} ·{' '}
                {activePoem.collectionTitle}
              </span>
            </div>

            {/* Chapbook Page Sheet */}
            <div className="overflow-hidden rounded-[36px] border border-[#1E1C1A]/10 bg-[#FFFFFF] px-7 py-10 shadow-[0_28px_72px_-32px_rgba(30,28,26,0.16)] sm:px-14 sm:py-14">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F9D8E4] px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#7B2547] uppercase">
                  <Feather className="h-3 w-3" aria-hidden="true" />
                  <span>{activePoem.collectionTitle}</span>
                </span>

                <a
                  href={WRITINGS_ARCHIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1E1C1A]/12 bg-[#FFFCF8] px-3.5 py-1 text-[11px] font-medium text-[#524B47] transition-colors hover:border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FFFCF8]"
                >
                  <span>Notion Archive</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6">
                <h1 className="font-serif text-5xl leading-[1.04] tracking-[-0.015em] text-[#1E1C1A] sm:text-[3.5rem]">
                  {activePoem.title}
                </h1>
                <SquiggleAccent variant="loop" className="-mt-1 -ml-1 h-7 w-28" />
              </div>

              <div className="mt-8 border-t border-[#1E1C1A]/8 pt-8">
                {activePoem.stanzas && activePoem.stanzas.length > 0 ? (
                  <div className="space-y-7 font-serif text-[22px] leading-[1.65] tracking-[0.005em] text-[#1E1C1A] sm:text-[24px]">
                    {activePoem.stanzas.map((stanza, sIdx) => (
                      <p key={sIdx} className="m-0">
                        {stanza.map((line, lIdx) => (
                          <span key={lIdx} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-[24px] bg-[#FAF2EE] px-6 py-8 text-center sm:px-8">
                    <p className="font-serif text-2xl text-[#1E1C1A]">
                      Archived in Notion
                    </p>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#524B47]">
                      The full text for <span className="font-medium text-[#1E1C1A]">{activePoem.title}</span> currently lives in Faye&apos;s Notion writings archive.
                    </p>
                    <a
                      href={WRITINGS_ARCHIVE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2.5 text-xs font-medium text-[#FFFCF8] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B]"
                    >
                      <span>Read full archive on Notion</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {/* Piece Colophon & Collection Stepping */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#1E1C1A]/8 pt-6">
                <button
                  type="button"
                  onClick={() => stepPoem(-1)}
                  disabled={activePoemCollectionPieces.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1E1C1A]/12 bg-[#FFFCF8] px-4 py-2 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous piece</span>
                </button>

                <span className="font-mono-index text-[10px] text-[#524B47] uppercase">
                  ← / → step · Esc back
                </span>

                <button
                  type="button"
                  onClick={() => stepPoem(1)}
                  disabled={activePoemCollectionPieces.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-2 text-xs font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B] disabled:opacity-40"
                >
                  <span>Next piece</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Sibling Pieces Quick Index inside This Collection */}
            <nav
              aria-label={`More pieces in ${activePoem.collectionTitle}`}
              className="mt-8 rounded-[28px] border border-[#1E1C1A]/8 bg-[#FFFFFF]/80 px-6 py-5"
            >
              <p className="font-mono-index text-[10px] font-medium tracking-[0.08em] text-[#524B47] uppercase">
                In {activePoem.collectionTitle}
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {activePoemCollectionPieces.map((piece) => {
                  const isCurrent = piece.slug === activePoem.slug;
                  const hasFullText = Boolean(piece.stanzas?.length);
                  return (
                    <button
                      key={piece.slug}
                      type="button"
                      onClick={() => openPoemPage(piece.collectionId, piece.slug)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        isCurrent
                          ? 'bg-[#1E1C1A] text-[#FFFCF8]'
                          : hasFullText
                            ? 'bg-[#F9D8E4]/75 text-[#5D1B35] hover:bg-[#1E1C1A] hover:text-[#FFFCF8]'
                            : 'bg-[#FAF2EE] text-[#524B47] hover:bg-[#1E1C1A] hover:text-[#FFFCF8]'
                      }`}
                    >
                      {hasFullText && !isCurrent && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#D94E3B]"
                        />
                      )}
                      <span>{piece.title}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </article>
        ) : (
        <>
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
            {/* Personal Projects & Featured Studio */}
            {projectEntries.length > 0 && (
              <section aria-label="Personal Projects" className="space-y-8">
                {category === 'All' && (
                  <div className="flex items-center justify-between px-1">
                    <span className="museum-caption text-[#524B47]">
                      Featured Studio &amp; Personal Projects
                    </span>
                    <span className="font-mono-index text-[10px] text-[#524B47] uppercase">
                      {projectEntries.length} live builds
                    </span>
                  </div>
                )}

                {/* Featured Framed Postcard / Ticket Showcase Card */}
                {featuredProjects.map((entry) => (
                  <div key={entry.id} className="animate-card-settle">
                    <TinyInternetGiftsArtifact
                      entry={entry}
                      variant="card"
                      onOpenShowcase={() => openShowcasePage(entry.id)}
                    />
                  </div>
                ))}

                {/* Companion Personal Builds Grid */}
                {companionProjects.length > 0 && (
                  <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
                    {companionProjects.map((entry, idx) => (
                      <div
                        key={entry.id}
                        style={{ animationDelay: `${(idx + 1) * 50}ms` }}
                        className="animate-card-settle flex"
                      >
                        {renderProjectCard(entry, idx + 1)}
                      </div>
                    ))}
                  </div>
                )}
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
                      Every title opens its own dedicated page — full archive also lives in Notion.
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
                    {entry.id === FEATURED_STUDIO_ID ? (
                      <TinyInternetGiftsArtifact
                        entry={entry}
                        variant="compact"
                        onOpenShowcase={
                          isCenter ? () => openShowcasePage(entry.id) : () => setActiveId(entry.id)
                        }
                      />
                    ) : entry.category === 'Projects' ? (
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
                  <span>{activeEntry.primaryLinkLabel || 'Open Live Build'}</span>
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
                    Select any piece below to open its dedicated page.
                  </p>

                  <ul
                    aria-label={`All pieces in ${activeEntry.title}`}
                    className="mt-8 flex flex-wrap gap-2.5 border-t border-[#1E1C1A]/8 pt-7"
                  >
                    {getCollectionPieces(activeEntry).map((piece) => {
                      const hasFullText = Boolean(piece.stanzas?.length);
                      return (
                        <li key={piece.slug}>
                          <button
                            type="button"
                            onClick={() => openPoemPage(piece.collectionId, piece.slug)}
                            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all hover:-translate-y-0.5 ${
                              hasFullText
                                ? 'bg-[#F9D8E4]/75 text-[#5D1B35] ring-1 ring-[#7B2547]/20 hover:bg-[#1E1C1A] hover:text-[#FFFCF8]'
                                : 'bg-[#FAF2EE] text-[#1E1C1A] ring-1 ring-[#1E1C1A]/8 hover:bg-[#1E1C1A] hover:text-[#FFFCF8]'
                            }`}
                          >
                            {hasFullText && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-[#D94E3B]"
                              />
                            )}
                            <span>{piece.title}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : activeEntry.id === FEATURED_STUDIO_ID ? (
                <TinyInternetGiftsArtifact entry={activeEntry} variant="showcase" />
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
                        <span>{activeEntry.primaryLinkLabel || 'Visit Live Build'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <h2 className="mt-4 font-serif text-4xl leading-[1.06] text-[#1E1C1A] sm:text-5xl">
                    {activeEntry.title}
                  </h2>

                  {activeEntry.image && (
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
                            fit="contain"
                          />
                        </div>
                      </div>
                    </div>
                  )}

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
        </>
        )}
      </div>
    </FullPageShell>
  );
}
