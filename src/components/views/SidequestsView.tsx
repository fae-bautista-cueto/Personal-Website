import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import {
  getProsePoetryCollectionById,
  getProsePoetryPiece,
  LDR_DECK_DATA,
  PROSE_POETRY_COLLECTIONS,
  SELAH_DECK_DATA,
  SIDEQUEST_DECK_CARDS,
  TINY_INTERNET_GIFTS_ENTRY,
  TINY_INTERNET_GIFTS_HANDLE,
  WRITINGS_ARCHIVE_URL,
  type ProsePoetryCollection,
  type SectionId,
  type SidequestDeckCardMeta,
  type SidequestDeckId,
  type WritingPiece,
} from '../../data/exhibitionData';
import { prefersReducedMotion } from '../../three/webglUtils';
import { FullPageShell } from '../FullPageShell';
import { NextRoomFooter } from '../NextRoomFooter';
import { TinyInternetGiftsArtifact } from '../TinyInternetGiftsArtifact';

interface SidequestsViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

type SidequestRouteState =
  | { view: 'stack' }
  | { view: 'card'; cardId: Exclude<SidequestDeckId, 'prose-and-poetry'> }
  | { view: 'poetry-collections' }
  | { view: 'poetry-collection'; collectionId: string }
  | { view: 'poetry-piece'; collectionId: string; slug: string };

const VALID_DECK_IDS = new Set<SidequestDeckId>(SIDEQUEST_DECK_CARDS.map((c) => c.id));
const TOTAL_PIECES = PROSE_POETRY_COLLECTIONS.reduce((sum, c) => sum + c.pieces.length, 0);
const DRAG_THRESHOLD_PX = 58;

const BOOKLET_SWATCHES: Record<
  SidequestDeckId,
  { swatch: string; ink: string; label: string }
> = {
  selah: { swatch: '#D9E2D5', ink: '#3F5240', label: 'Folio 01 · Product' },
  'tiny-internet-gifts': {
    swatch: '#E8D6D1',
    ink: '#7C4A42',
    label: 'Folio 02 · Studio',
  },
  ldr: { swatch: '#D7E2E8', ink: '#395261', label: 'Folio 03 · Archive' },
  'prose-and-poetry': {
    swatch: '#E8D6D1',
    ink: '#E8D6D1',
    label: 'Folio 04 · Chapbook',
  },
};

function parseSidequestsHash(): { route: SidequestRouteState; deckIndex: number } {
  if (typeof window === 'undefined') {
    return { route: { view: 'stack' }, deckIndex: 0 };
  }
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] !== 'sidequests' || parts.length === 1) {
    return { route: { view: 'stack' }, deckIndex: 0 };
  }

  const seg1 = parts[1];

  if (seg1 === 'selah' || seg1 === 'tiny-internet-gifts' || seg1 === 'ldr') {
    const idx = SIDEQUEST_DECK_CARDS.findIndex((c) => c.id === seg1);
    return {
      route: { view: 'card', cardId: seg1 },
      deckIndex: idx >= 0 ? idx : 0,
    };
  }

  if (seg1 === 'prose-and-poetry') {
    const poetryIdx = SIDEQUEST_DECK_CARDS.findIndex((c) => c.id === 'prose-and-poetry');
    if (parts.length === 2) {
      return { route: { view: 'poetry-collections' }, deckIndex: poetryIdx };
    }
    const colId = parts[2];
    const col = getProsePoetryCollectionById(colId);
    if (!col) {
      return { route: { view: 'poetry-collections' }, deckIndex: poetryIdx };
    }
    if (parts.length >= 4) {
      const piece = getProsePoetryPiece(colId, parts[3]);
      if (piece) {
        return {
          route: { view: 'poetry-piece', collectionId: colId, slug: piece.slug },
          deckIndex: poetryIdx,
        };
      }
    }
    return {
      route: { view: 'poetry-collection', collectionId: colId },
      deckIndex: poetryIdx,
    };
  }

  if (parts.length >= 3 && !VALID_DECK_IDS.has(seg1 as SidequestDeckId)) {
    const piece = getProsePoetryPiece(seg1, parts[2]);
    if (piece) {
      const poetryIdx = SIDEQUEST_DECK_CARDS.findIndex((c) => c.id === 'prose-and-poetry');
      return {
        route: { view: 'poetry-piece', collectionId: piece.collectionId, slug: piece.slug },
        deckIndex: poetryIdx,
      };
    }
  }

  return { route: { view: 'stack' }, deckIndex: 0 };
}

function writeSidequestsHash(route: SidequestRouteState) {
  if (typeof window === 'undefined') return;
  let nextHash = '#/sidequests';
  if (route.view === 'card') {
    nextHash = `#/sidequests/${route.cardId}`;
  } else if (route.view === 'poetry-collections') {
    nextHash = '#/sidequests/prose-and-poetry';
  } else if (route.view === 'poetry-collection') {
    nextHash = `#/sidequests/prose-and-poetry/${route.collectionId}`;
  } else if (route.view === 'poetry-piece') {
    nextHash = `#/sidequests/prose-and-poetry/${route.collectionId}/${route.slug}`;
  }
  if (window.location.hash !== nextHash) {
    window.history.replaceState(null, '', nextHash);
  }
}

export function SidequestsView({
  onBackToRoom,
  onSwitchSection,
  isExiting,
}: SidequestsViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const initial = useMemo(() => parseSidequestsHash(), []);
  const [route, setRoute] = useState<SidequestRouteState>(initial.route);
  const [activeIndex, setActiveIndex] = useState<number>(initial.deckIndex);

  const dragStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const didDragRef = useRef<boolean>(false);
  const [dragX, setDragX] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const activeDeckCard: SidequestDeckCardMeta =
    SIDEQUEST_DECK_CARDS[activeIndex] ?? SIDEQUEST_DECK_CARDS[0];

  const scrollTop = useCallback(() => {
    scrollRef.current?.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const navigateRoute = useCallback(
    (next: SidequestRouteState, syncDeckId?: SidequestDeckId) => {
      if (syncDeckId) {
        const idx = SIDEQUEST_DECK_CARDS.findIndex((c) => c.id === syncDeckId);
        if (idx >= 0) setActiveIndex(idx);
      }
      setRoute(next);
      writeSidequestsHash(next);
      scrollTop();
    },
    [scrollTop],
  );

  const openDeckCard = useCallback(
    (cardId: SidequestDeckId) => {
      if (cardId === 'prose-and-poetry') {
        navigateRoute({ view: 'poetry-collections' }, cardId);
      } else {
        navigateRoute({ view: 'card', cardId }, cardId);
      }
    },
    [navigateRoute],
  );

  const stepDeck = useCallback((delta: -1 | 1) => {
    setActiveIndex(
      (prev) => (prev + delta + SIDEQUEST_DECK_CARDS.length) % SIDEQUEST_DECK_CARDS.length,
    );
  }, []);

  const activeCollection: ProsePoetryCollection | null = useMemo(() => {
    if (route.view === 'poetry-collection' || route.view === 'poetry-piece') {
      return getProsePoetryCollectionById(route.collectionId);
    }
    return null;
  }, [route]);

  const activePiece: WritingPiece | null = useMemo(() => {
    if (route.view === 'poetry-piece') {
      return getProsePoetryPiece(route.collectionId, route.slug);
    }
    return null;
  }, [route]);

  const stepPiece = useCallback(
    (delta: -1 | 1) => {
      if (!activeCollection || !activePiece || activeCollection.pieces.length <= 1) return;
      const curIdx = activeCollection.pieces.findIndex((p) => p.slug === activePiece.slug);
      if (curIdx < 0) return;
      const nextPiece =
        activeCollection.pieces[
          (curIdx + delta + activeCollection.pieces.length) % activeCollection.pieces.length
        ];
      navigateRoute({
        view: 'poetry-piece',
        collectionId: activeCollection.id,
        slug: nextPiece.slug,
      });
    },
    [activeCollection, activePiece, navigateRoute],
  );

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseSidequestsHash();
      setRoute(parsed.route);
      setActiveIndex(parsed.deckIndex);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (route.view === 'poetry-piece') {
        if (e.key === 'Escape') {
          e.stopImmediatePropagation();
          navigateRoute({ view: 'poetry-collection', collectionId: route.collectionId });
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepPiece(1);
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepPiece(-1);
          return;
        }
        return;
      }

      if (route.view === 'poetry-collection') {
        if (e.key === 'Escape') {
          e.stopImmediatePropagation();
          navigateRoute({ view: 'poetry-collections' });
        }
        return;
      }

      if (route.view === 'poetry-collections' || route.view === 'card') {
        if (e.key === 'Escape') {
          e.stopImmediatePropagation();
          navigateRoute({ view: 'stack' });
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepDeck(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepDeck(-1);
      } else if (e.key === 'Enter' && document.activeElement === document.body) {
        openDeckCard(activeDeckCard.id);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [route, navigateRoute, stepPiece, stepDeck, openDeckCard, activeDeckCard.id]);

  const handleDeckPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button')) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId };
    didDragRef.current = false;
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Safe no-op
    }
  };

  const handleDeckPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!didDragRef.current && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
      dragStartRef.current = null;
      setIsDragging(false);
      setDragX(0);
      return;
    }
    if (Math.abs(dx) > 8) {
      didDragRef.current = true;
    }
    setDragX(Math.max(-180, Math.min(180, dx)));
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start) return;
    const dx = e.clientX - start.x;
    try {
      if (e.currentTarget.hasPointerCapture(start.pointerId)) {
        e.currentTarget.releasePointerCapture(start.pointerId);
      }
    } catch {
      // Safe no-op
    }
    dragStartRef.current = null;
    setIsDragging(false);
    setDragX(0);

    if (dx <= -DRAG_THRESHOLD_PX) {
      stepDeck(1);
    } else if (dx >= DRAG_THRESHOLD_PX) {
      stepDeck(-1);
    }
  };

  const renderDeckCardFace = (card: SidequestDeckCardMeta, isFront: boolean) => {
    if (card.id === 'tiny-internet-gifts') {
      return (
        <div
          onClick={() => {
            if (didDragRef.current) return;
            if (isFront) {
              openDeckCard('tiny-internet-gifts');
            } else {
              const idx = SIDEQUEST_DECK_CARDS.findIndex((c) => c.id === card.id);
              if (idx >= 0) setActiveIndex(idx);
            }
          }}
          className="cursor-pointer select-none"
        >
          <TinyInternetGiftsArtifact
            entry={TINY_INTERNET_GIFTS_ENTRY}
            variant="compact"
            onOpenShowcase={() => openDeckCard('tiny-internet-gifts')}
          />
        </div>
      );
    }

    const swatch = BOOKLET_SWATCHES[card.id];
    const isPoetryBooklet = card.id === 'prose-and-poetry';

    return (
      <article
        onClick={() => {
          if (didDragRef.current) return;
          if (isFront) {
            openDeckCard(card.id);
          } else {
            const idx = SIDEQUEST_DECK_CARDS.findIndex((c) => c.id === card.id);
            if (idx >= 0) setActiveIndex(idx);
          }
        }}
        className={`relative flex min-h-[415px] cursor-pointer flex-col justify-between overflow-hidden rounded-[12px] border shadow-[0_14px_36px_rgba(28,25,23,0.09)] transition-shadow duration-200 select-none sm:min-h-[445px] ${
          isPoetryBooklet
            ? 'border-[#1C1917]/20 bg-[#1C1917] text-[#FAF8F5]'
            : 'border-[#1C1917]/12 bg-[#FAF8F5] text-[#1C1917]'
        }`}
      >
        {/* Subtle Stitched Folio Spine Line along left edge */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-3.5 w-[1px] border-l border-dashed ${
            isPoetryBooklet ? 'border-[#E8D6D1]/45' : 'border-[#1C1917]/14'
          }`}
        />

        <div className="p-7 pl-9 sm:p-8 sm:pl-10">
          {/* Running Folio Header */}
          <div
            className={`flex items-center justify-between gap-3 border-b pb-3 ${
              isPoetryBooklet ? 'border-[#FAF8F5]/14' : 'border-[#1C1917]/10'
            }`}
          >
            <span className="flex items-center gap-2 font-mono-index text-[10px] tracking-[0.14em] uppercase">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: swatch.swatch }}
              />
              <span style={{ color: swatch.ink }}>{swatch.label}</span>
            </span>
            <span
              className={`font-mono-index text-[10px] tabular-nums ${
                isPoetryBooklet ? 'text-[#FAF8F5]/55' : 'text-[#78716C]'
              }`}
            >
              No. {card.index}
            </span>
          </div>

          {/* Editorial Serif Cover Headline */}
          <h2 className="font-serif mt-5 text-[2.35rem] leading-[1.06] font-normal tracking-[-0.015em] sm:text-[2.65rem]">
            {card.title}
          </h2>
          <p
            className={`font-mono-index mt-2 text-[10px] tracking-[0.12em] uppercase ${
              isPoetryBooklet ? 'text-[#E8D6D1]/85' : 'text-[#78716C]'
            }`}
          >
            {card.subtitle}
          </p>

          {isPoetryBooklet && <div className="red-thread-rule mt-5" aria-hidden="true" />}

          <p
            className={`mt-4 max-w-[44ch] text-[13.5px] leading-[1.72] ${
              isPoetryBooklet ? 'text-[#FAF8F5]/75' : 'text-[#57534E]'
            }`}
          >
            {card.overview}
          </p>

          {/* Card-specific preview index */}
          {card.id === 'selah' && (
            <div className="mt-5 border-t border-[#1C1917]/10 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {SELAH_DECK_DATA.actions.map((action) => (
                  <a
                    key={action.label}
                    href={action.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`font-mono-index inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[10px] tracking-[0.1em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                      action.role === 'primary'
                        ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5] hover:opacity-88'
                        : 'border-[#1C1917]/15 bg-[#D9E2D5]/55 text-[#1C1917] hover:border-[#1C1917]/32'
                    }`}
                  >
                    <span>{action.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {card.id === 'ldr' && (
            <div className="mt-5 divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10 text-xs">
              {LDR_DECK_DATA.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2 py-2.5">
                  <span className="truncate text-[#1C1917]">
                    <span className="font-mono-index mr-2 text-[10px] text-[#395261]">
                      {item.index}
                    </span>
                    {item.title}
                  </span>
                  <span className="font-mono-index shrink-0 text-[9.5px] tracking-[0.1em] text-[#78716C] uppercase">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          )}

          {card.id === 'prose-and-poetry' && (
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#FAF8F5]/14 pt-4 text-xs">
              {PROSE_POETRY_COLLECTIONS.map((col) => (
                <div key={col.id} className="flex items-baseline justify-between gap-2 truncate">
                  <span className="truncate font-serif text-[17px] italic text-[#FAF8F5]/90">
                    {col.title}
                  </span>
                  <span className="font-mono-index shrink-0 text-[10px] tabular-nums text-[#E8D6D1]">
                    {col.pieces.length}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Booklet Footer Strip */}
        <div
          className={`flex items-center justify-between gap-3 border-t px-7 py-3.5 pl-9 sm:px-8 sm:pl-10 ${
            isPoetryBooklet
              ? 'border-[#FAF8F5]/12 bg-[#FAF8F5]/[0.03]'
              : 'border-[#1C1917]/10 bg-[#EDE9E1]/40'
          }`}
        >
          <span
            className={`font-mono-index text-[9.5px] tracking-[0.12em] uppercase ${
              isPoetryBooklet ? 'text-[#FAF8F5]/55' : 'text-[#78716C]'
            }`}
          >
            {isFront ? 'Click cover to open' : 'Click to bring forward'}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openDeckCard(card.id);
            }}
            className={`font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1 text-[10px] tracking-[0.1em] uppercase transition-colors whitespace-nowrap shrink-0 ${
              isPoetryBooklet
                ? 'border-[#E8D6D1]/35 text-[#E8D6D1] hover:border-[#E8D6D1] hover:bg-[#E8D6D1] hover:text-[#1C1917]'
                : 'border-[#1C1917]/16 bg-[#FAF8F5] text-[#1C1917] hover:border-[#1C1917]/35'
            }`}
          >
            <span>{card.actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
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
      <div className="mx-auto max-w-[1140px] overflow-x-clip px-4 pt-24 pb-24 sm:px-8 sm:pt-28">
        {/* Top Running Archive Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 pb-3.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] uppercase">
          <span>04 / Sidequests</span>
          <span className="text-[#7C4A42]">Loose Notes &amp; Poetry Chapbooks</span>
        </div>

        {/* ================================================================ */}
        {/* EXPANDED CARD 01: SELAH (UNIFIED LANDING + PRAYER APP)           */}
        {/* ================================================================ */}
        {route.view === 'card' && route.cardId === 'selah' && (
          <div key="expanded-selah" className="animate-card-settle mx-auto max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigateRoute({ view: 'stack' }, 'selah')}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Card Stack</span>
              </button>
              <span className="font-mono-index text-[10.5px] tracking-[0.12em] tabular-nums text-[#78716C] uppercase">
                Sidequests / 01 Selah
              </span>
            </div>

            <article className="museum-card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/10 bg-[#D9E2D5]/42 px-7 py-3.5 font-mono-index text-[10px] tracking-[0.14em] text-[#3F5240] uppercase sm:px-11">
                <span>Folio 01 · {SELAH_DECK_DATA.kicker}</span>
                <span>Lovable Build</span>
              </div>

              <div className="p-7 sm:p-11">
                <h1 className="font-serif text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl lg:text-[3.6rem]">
                  {SELAH_DECK_DATA.title}
                </h1>

                <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.82] text-[#57534E]">
                  {SELAH_DECK_DATA.overview}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {SELAH_DECK_DATA.actions.map((action) => (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-mono-index inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[10.5px] tracking-[0.12em] uppercase transition-all whitespace-nowrap shrink-0 ${
                        action.role === 'primary'
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5] hover:opacity-88'
                          : 'border-[#1C1917]/16 bg-[#D9E2D5]/55 text-[#1C1917] hover:border-[#1C1917]/32'
                      }`}
                    >
                      <span>{action.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <div className="mt-9 border-t border-[#1C1917]/10 pt-7">
                  <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#3F5240] uppercase">
                    Key Highlights
                  </p>
                  <ul className="mt-4 max-w-[56ch] space-y-2.5 text-sm leading-relaxed text-[#57534E]">
                    {SELAH_DECK_DATA.highlights.map((item) => (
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
                </div>

                <div className="mt-9 border-t border-[#1C1917]/10 pt-7">
                  <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                    Included in Selah
                  </p>
                  <div className="mt-4 divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10">
                    {SELAH_DECK_DATA.facets.map((facet, idx) => (
                      <div
                        key={facet.name}
                        className="flex flex-col justify-between gap-3 py-4.5 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                            <span className="font-mono-index text-[10.5px] tabular-nums text-[#3F5240]">
                              0{idx + 1}
                            </span>
                            <h2 className="font-serif text-[1.5rem] font-medium text-[#1C1917]">
                              {facet.name}
                            </h2>
                            <span className="font-mono-index text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
                              · {facet.role}
                            </span>
                          </div>
                          <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-[#57534E]">
                            {facet.description}
                          </p>
                        </div>
                        <a
                          href={facet.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono-index inline-flex shrink-0 items-center gap-1 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-1.5 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32"
                        >
                          <span>open</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* ================================================================ */}
        {/* EXPANDED CARD 02: TINY INTERNET GIFTS (EMBEDDED ARTIFACT)        */}
        {/* ================================================================ */}
        {route.view === 'card' && route.cardId === 'tiny-internet-gifts' && (
          <div key="expanded-tig" className="animate-card-settle mx-auto max-w-5xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigateRoute({ view: 'stack' }, 'tiny-internet-gifts')}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Card Stack</span>
              </button>
              <span className="font-mono-index text-[10.5px] tracking-[0.12em] text-[#7C4A42] uppercase">
                Sidequests / 02 Tiny Internet Gifts · {TINY_INTERNET_GIFTS_HANDLE}
              </span>
            </div>

            <TinyInternetGiftsArtifact entry={TINY_INTERNET_GIFTS_ENTRY} variant="showcase" />

            <section className="museum-card p-7 sm:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#1C1917]/10 pb-4">
                <div>
                  <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#7C4A42] uppercase">
                    Boutique Digital Keepsake Studio · PH ↔ FI
                  </p>
                  <h2 className="font-serif mt-1.5 text-3xl font-normal tracking-[-0.015em] text-[#1C1917] sm:text-4xl">
                    Seasonal Skins &amp; Custom Editions
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => openDeckCard('ldr')}
                  className="font-mono-index cursor-pointer text-[10.5px] tracking-[0.1em] text-[#1C1917] uppercase underline decoration-[#7C4A42]/45 underline-offset-4 transition-colors hover:text-[#7C4A42]"
                >
                  See early PH ↔ FI prototypes in 03 LDR →
                </button>
              </div>

              <div className="mt-5 max-w-[56ch] space-y-3.5 text-sm leading-[1.82] text-[#57534E]">
                {TINY_INTERNET_GIFTS_ENTRY.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================================================================ */}
        {/* EXPANDED CARD 03: LONG-DISTANCE RELATIONSHIP (CONSOLIDATED LDR)  */}
        {/* ================================================================ */}
        {route.view === 'card' && route.cardId === 'ldr' && (
          <div key="expanded-ldr" className="animate-card-settle mx-auto max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigateRoute({ view: 'stack' }, 'ldr')}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Card Stack</span>
              </button>
              <span className="font-mono-index text-[10.5px] tracking-[0.12em] text-[#78716C] uppercase">
                Sidequests / 03 LDR · {LDR_DECK_DATA.corridorLabel}
              </span>
            </div>

            <article className="museum-card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/10 bg-[#D7E2E8]/42 px-7 py-3.5 font-mono-index text-[10px] tracking-[0.14em] text-[#395261] uppercase sm:px-11">
                <span>Folio 03 · {LDR_DECK_DATA.kicker}</span>
                <span>{LDR_DECK_DATA.items.length} Personal Builds</span>
              </div>

              <div className="p-7 sm:p-11">
                <h1 className="font-serif text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl lg:text-[3.5rem]">
                  {LDR_DECK_DATA.title}
                </h1>

                <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.82] text-[#57534E]">
                  {LDR_DECK_DATA.overview}
                </p>

                <div className="mt-8 divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10">
                  {LDR_DECK_DATA.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-4 py-5.5 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <span className="font-mono-index text-[11px] tabular-nums text-[#395261]">
                            {item.index}
                          </span>
                          <h2 className="font-serif text-[1.6rem] leading-snug font-medium text-[#1C1917]">
                            {item.title}
                          </h2>
                          <span className="font-mono-index text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
                            · {item.tag}
                          </span>
                        </div>
                        <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-[#57534E]">
                          {item.description}
                        </p>
                        <p className="font-mono-index mt-1.5 truncate text-[10px] text-[#78716C]">
                          {item.urlLabel} · {item.footnote}
                        </p>
                      </div>

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-index inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/35 sm:self-center whitespace-nowrap"
                      >
                        <span>open</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
                  <span>
                    These personal keepsakes grew into{' '}
                    <strong className="font-medium text-[#1C1917]">Tiny Internet Gifts</strong>.
                  </span>
                  <button
                    type="button"
                    onClick={() => openDeckCard('tiny-internet-gifts')}
                    className="font-mono-index cursor-pointer text-[10.5px] tracking-[0.1em] text-[#1C1917] uppercase underline decoration-[#7C4A42]/45 underline-offset-4 transition-colors hover:text-[#7C4A42]"
                  >
                    Open 02 Tiny Internet Gifts →
                  </button>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* ================================================================ */}
        {/* EXPANDED CARD 04 — LEVEL 2A: PROSE & POETRY COLLECTIONS VIEW     */}
        {/* ================================================================ */}
        {route.view === 'poetry-collections' && (
          <div
            key="poetry-collections"
            className="animate-card-settle mx-auto max-w-4xl space-y-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigateRoute({ view: 'stack' }, 'prose-and-poetry')}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Card Stack</span>
              </button>

              <nav
                aria-label="Breadcrumb"
                className="font-mono-index flex flex-wrap items-center gap-1.5 text-[10.5px] tracking-[0.08em] text-[#78716C] lowercase"
              >
                <button
                  type="button"
                  onClick={() => navigateRoute({ view: 'stack' }, 'prose-and-poetry')}
                  className="cursor-pointer transition-colors hover:text-[#1C1917]"
                >
                  sidequests
                </button>
                <span aria-hidden="true">/</span>
                <span className="text-[#1C1917]">prose &amp; poetry</span>
              </nav>
            </div>

            {/* Quiet Deep Charcoal Poetry Monograph Header */}
            <header className="rounded-[12px] border border-[#1C1917]/16 bg-[#1C1917] p-8 text-[#FAF8F5] shadow-[0_14px_36px_rgba(28,25,23,0.12)] sm:p-11">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#E8D6D1] uppercase">
                    Folio 04 · Poetry &amp; Prose Chapbooks
                  </p>
                  <h1 className="font-serif mt-3 text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl lg:text-[3.5rem]">
                    Four Collections
                  </h1>
                  <div className="red-thread-rule mt-5 max-w-xs" aria-hidden="true" />
                  <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[#FAF8F5]/75">
                    {PROSE_POETRY_COLLECTIONS.length} chapbooks · {TOTAL_PIECES} titled pieces.
                    Open any booklet below to read individual pages directly inside this room.
                  </p>
                </div>

                <a
                  href={WRITINGS_ARCHIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-full border border-[#E8D6D1]/35 bg-[#FAF8F5]/5 px-4 py-2 text-[10px] tracking-[0.12em] text-[#E8D6D1] uppercase transition-colors hover:border-[#E8D6D1] hover:bg-[#E8D6D1] hover:text-[#1C1917]"
                >
                  <span>Full archive on Notion</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </header>

            {/* 2x2 Chapbook Covers Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PROSE_POETRY_COLLECTIONS.map((col, idx) => {
                const swatches = ['#E8D6D1', '#D9E2D5', '#D7E2E8', '#EFE7CE'];
                const swatch = swatches[idx % swatches.length];
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() =>
                      navigateRoute({ view: 'poetry-collection', collectionId: col.id })
                    }
                    className="museum-card-interactive group relative flex cursor-pointer flex-col justify-between p-7 pl-9 text-left sm:p-8 sm:pl-10"
                  >
                    {/* Delicate Stitched Spine Thread */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-3.5 w-[1px] border-l border-dashed border-[#7C4A42]/35"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-[#1C1917]/10 pb-3 text-[10px]">
                        <span className="flex items-center gap-2 font-mono-index tracking-[0.14em] tabular-nums text-[#7C4A42] uppercase">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: swatch }}
                          />
                          <span>Chapbook {col.index}</span>
                        </span>
                        <span className="font-mono-index tabular-nums text-[#78716C]">
                          {col.pieces.length} pieces
                          {col.publishedCount > 0 ? ` · ${col.publishedCount} in gallery` : ''}
                        </span>
                      </div>

                      <h2 className="font-serif mt-5 text-[2rem] leading-[1.1] font-normal tracking-[-0.015em] text-[#1C1917] transition-opacity group-hover:opacity-75">
                        {col.title}
                      </h2>

                      <p className="mt-2.5 max-w-[44ch] text-sm leading-relaxed text-[#57534E]">
                        {col.moodLine}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#1C1917]/10 pt-4 font-mono-index text-[10px] tracking-[0.14em] text-[#57534E] uppercase transition-colors group-hover:text-[#1C1917]">
                      <span>Open Chapbook</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* EXPANDED CARD 04 — LEVEL 2B: SINGLE COLLECTION PIECE INDEX       */}
        {/* ================================================================ */}
        {route.view === 'poetry-collection' && activeCollection && (
          <div
            key={`collection-${activeCollection.id}`}
            className="animate-card-settle mx-auto max-w-3xl space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigateRoute({ view: 'poetry-collections' })}
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Collections</span>
              </button>

              <nav
                aria-label="Breadcrumb"
                className="font-mono-index flex flex-wrap items-center gap-1.5 text-[10.5px] tracking-[0.06em] text-[#78716C] lowercase"
              >
                <button
                  type="button"
                  onClick={() => navigateRoute({ view: 'stack' }, 'prose-and-poetry')}
                  className="cursor-pointer transition-colors hover:text-[#1C1917]"
                >
                  sidequests
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => navigateRoute({ view: 'poetry-collections' })}
                  className="cursor-pointer transition-colors hover:text-[#1C1917]"
                >
                  prose &amp; poetry
                </button>
                <span aria-hidden="true">/</span>
                <span className="text-[#1C1917]">{activeCollection.title}</span>
              </nav>
            </div>

            <article className="museum-card relative overflow-hidden p-8 pl-10 sm:p-12 sm:pl-14">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-4 w-[1px] border-l border-dashed border-[#7C4A42]/35"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-index text-[10px] tracking-[0.14em] uppercase">
                <span className="text-[#7C4A42]">
                  Chapbook {activeCollection.index} · Contents
                </span>
                <span className="tabular-nums text-[#78716C]">
                  {activeCollection.pieces.length} pieces
                  {activeCollection.publishedCount > 0
                    ? ` · ${activeCollection.publishedCount} full text in gallery`
                    : ''}
                </span>
              </div>

              <h1 className="font-serif mt-4 text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
                {activeCollection.title}
              </h1>
              <p className="mt-2.5 max-w-[54ch] text-sm leading-relaxed text-[#57534E]">
                {activeCollection.moodLine}
              </p>

              <div className="red-thread-rule mt-6" aria-hidden="true" />

              {/* Crisp Printed Booklet Table of Contents */}
              <ol className="mt-4 divide-y divide-[#1C1917]/10 border-b border-[#1C1917]/10">
                {activeCollection.pieces.map((piece) => {
                  const hasFullText = Boolean(piece.stanzas?.length);
                  return (
                    <li key={piece.slug}>
                      <button
                        type="button"
                        onClick={() =>
                          navigateRoute({
                            view: 'poetry-piece',
                            collectionId: activeCollection.id,
                            slug: piece.slug,
                          })
                        }
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors hover:bg-[#EDE9E1]/35 sm:px-2"
                      >
                        <div className="flex min-w-0 items-baseline gap-4">
                          <span className="font-mono-index w-6 shrink-0 text-[10.5px] tabular-nums text-[#7C4A42]">
                            {String(piece.indexInCollection + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate font-serif text-[1.45rem] tracking-[-0.01em] text-[#1C1917] transition-opacity group-hover:opacity-75">
                            {piece.title}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <span
                            className={`font-mono-index hidden text-[9.5px] tracking-[0.12em] uppercase sm:inline ${
                              hasFullText ? 'text-[#3F5240]' : 'text-[#78716C]'
                            }`}
                          >
                            {hasFullText ? 'full text' : 'notion'}
                          </span>
                          <ChevronRight
                            className="h-4 w-4 text-[#78716C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#1C1917]"
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#78716C]">
                <span className="font-mono-index text-[10px] tracking-[0.1em] uppercase">
                  Select any title to open its reading page
                </span>
                <a
                  href={activeCollection.archiveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex items-center gap-1 text-[10.5px] text-[#1C1917] underline decoration-[#7C4A42]/45 underline-offset-4 transition-colors hover:text-[#7C4A42]"
                >
                  <span>Read full Notion archive</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        )}

        {/* ================================================================ */}
        {/* EXPANDED CARD 04 — LEVEL 3: INDIVIDUAL POEM / PIECE READING PAGE */}
        {/* ================================================================ */}
        {route.view === 'poetry-piece' && activeCollection && activePiece && (
          <article
            key={`piece-${activePiece.collectionId}-${activePiece.slug}`}
            aria-label={activePiece.title}
            className="animate-card-settle mx-auto max-w-2xl"
          >
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-1.5 font-mono-index text-[10.5px] tracking-[0.06em] leading-relaxed text-[#78716C] lowercase"
            >
              <button
                type="button"
                onClick={() => navigateRoute({ view: 'stack' }, 'prose-and-poetry')}
                className="cursor-pointer transition-colors hover:text-[#1C1917]"
              >
                sidequests
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => navigateRoute({ view: 'poetry-collections' })}
                className="cursor-pointer transition-colors hover:text-[#1C1917]"
              >
                prose &amp; poetry
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() =>
                  navigateRoute({
                    view: 'poetry-collection',
                    collectionId: activeCollection.id,
                  })
                }
                className="cursor-pointer transition-colors hover:text-[#1C1917]"
              >
                {activeCollection.title}
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#1C1917]">{activePiece.title}</span>
            </nav>

            {/* Stitched Archival Poetry Sheet */}
            <div className="museum-card relative overflow-hidden px-7 py-10 pl-10 sm:px-14 sm:py-14 sm:pl-16">
              {/* Thin vertical dusty-blush binding stitch */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-4 w-[1px] border-l border-dashed border-[#7C4A42]/35"
              />

              {/* Quiet Running Page Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-index text-[10px] tracking-[0.14em] uppercase">
                <span className="tabular-nums text-[#7C4A42]">
                  P. {String(activePiece.indexInCollection + 1).padStart(2, '0')} /{' '}
                  {String(activePiece.totalInCollection).padStart(2, '0')} ·{' '}
                  {activePiece.collectionTitle}
                </span>
                <span className="text-[#78716C]">
                  {activePiece.stanzas?.length ? 'In Print' : 'Notion Archive'}
                </span>
              </div>

              <div className="mt-6">
                <h1 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-[3.1rem]">
                  {activePiece.title}
                </h1>
              </div>

              {/* Delicate Editorial Thread Divider */}
              <div className="red-thread-rule mt-6" aria-hidden="true" />

              {/* Full Piece Text preserving line breaks and stanzas */}
              <div className="mt-10">
                {activePiece.stanzas && activePiece.stanzas.length > 0 ? (
                  <div className="max-w-[54ch] space-y-7 font-serif text-[21px] leading-[1.74] tracking-[-0.004em] text-[#1C1917] sm:text-[23px]">
                    {activePiece.stanzas.map((stanza, sIdx) => (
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
                  <div className="rounded-[8px] border border-dashed border-[#1C1917]/18 bg-[#EDE9E1]/40 px-6 py-9 text-center sm:px-8">
                    <p className="font-serif text-2xl font-normal text-[#1C1917]">
                      Archived in Notion
                    </p>
                    <p className="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-[#57534E]">
                      The full text for{' '}
                      <span className="font-medium text-[#1C1917]">{activePiece.title}</span>{' '}
                      currently lives in Faye&apos;s Notion writings archive.
                    </p>
                    <a
                      href={WRITINGS_ARCHIVE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-index mt-5 inline-flex items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2.5 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88"
                    >
                      <span>Read full archive on Notion</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {/* Piece Footer Controls: Back to Collection + Prev / Next Piece */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C1917]/10 pt-6">
                <button
                  type="button"
                  onClick={() =>
                    navigateRoute({
                      view: 'poetry-collection',
                      collectionId: activeCollection.id,
                    })
                  }
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 text-[10.5px] tracking-[0.12em] text-[#57534E] uppercase transition-colors hover:text-[#1C1917] whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Collection</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepPiece(-1)}
                    disabled={activeCollection.pieces.length <= 1}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-1.5 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 disabled:opacity-35 whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev Piece</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPiece(1)}
                    disabled={activeCollection.pieces.length <= 1}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917] bg-[#1C1917] px-4 py-1.5 text-[10px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 disabled:opacity-35 whitespace-nowrap shrink-0"
                  >
                    <span>Next Piece</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* ================================================================ */}
        {/* DEFAULT VIEW: AUTOMATIC 4-CARD FOLDED EDITORIAL FOLIO STACK      */}
        {/* ================================================================ */}
        {route.view === 'stack' && (
          <div key="sidequests-stack" className="animate-card-settle">
            {/* Refined Editorial Masthead */}
            <header className="mx-auto max-w-2xl text-center">
              <h1 className="font-serif text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl lg:text-[3.6rem]">
                Sidequests &amp;{' '}
                <em className="italic text-[#7C4A42]">Loose Notes</em>
              </h1>

              <p className="mx-auto mt-3 max-w-[48ch] text-sm leading-relaxed text-[#57534E]">
                Four folded folios — drag, click, or step through the deck to open each booklet
                inside.
              </p>
            </header>

            {/* Clean Segmented Direct Jump Bar */}
            <nav aria-label="Jump to sidequest card" className="mt-7 flex justify-center">
              <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[#1C1917]/12 bg-[#FAF8F5] p-1 shadow-[0_2px_10px_rgba(28,25,23,0.03)]">
                {SIDEQUEST_DECK_CARDS.map((card, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`font-mono-index cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#1C1917] font-medium text-[#FAF8F5]'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      <span
                        className={`tabular-nums ${
                          isActive ? 'text-[#E8D6D1]' : 'text-[#78716C]'
                        }`}
                      >
                        {card.index}
                      </span>{' '}
                      <span>{card.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Interactive Stacked Folio Deck Stage */}
            <section
              aria-label="Sidequests card stack"
              onPointerDown={handleDeckPointerDown}
              onPointerMove={handleDeckPointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className="relative mx-auto mt-7 flex min-h-[475px] w-full max-w-[920px] touch-pan-y items-center justify-center sm:min-h-[510px]"
            >
              {SIDEQUEST_DECK_CARDS.map((card, idx) => {
                const len = SIDEQUEST_DECK_CARDS.length;
                let offset = idx - activeIndex;
                if (offset > Math.floor(len / 2)) offset -= len;
                if (offset < -Math.floor(len / 2)) offset += len;
                if (offset === -2) offset = 2;

                const absOffset = Math.abs(offset);
                const isFront = offset === 0;

                const baseShiftX =
                  offset === 0 ? 0 : offset === 1 ? 122 : offset === -1 ? -122 : 206;
                const shiftX = isFront ? dragX : baseShiftX + dragX * 0.14;
                const shiftY = absOffset * 14;
                const rotZ = isFront
                  ? dragX * 0.035
                  : offset === 1
                    ? 3.5
                    : offset === -1
                      ? -3.5
                      : 6;
                const scale = isFront ? 1 : absOffset === 1 ? 0.92 : 0.84;
                const opacity = isFront ? 1 : absOffset === 1 ? 0.85 : 0.45;
                const zIndex = isFront ? 30 : absOffset === 1 ? 20 : 10;

                return (
                  <div
                    key={card.id}
                    className={`absolute w-[min(90vw,395px)] sm:w-[440px] ${
                      isDragging
                        ? 'transition-none'
                        : 'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    }`}
                    style={{
                      zIndex,
                      opacity,
                      transform: `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${rotZ}deg) scale(${scale})`,
                    }}
                  >
                    {renderDeckCardFace(card, isFront)}
                  </div>
                );
              })}
            </section>

            {/* Quiet Prev / Counter / Next Controls */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => stepDeck(-1)}
                className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-5 py-2 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <span className="font-mono-index min-w-[74px] text-center text-[10.5px] tracking-[0.14em] tabular-nums text-[#78716C]">
                {activeDeckCard.index} / 0{SIDEQUEST_DECK_CARDS.length}
              </span>

              <button
                type="button"
                onClick={() => stepDeck(1)}
                className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2 text-[10px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Booklet Footer: Next Room → Contact */}
        <NextRoomFooter currentSection="sidequests" onSwitchSection={onSwitchSection} />
      </div>
    </FullPageShell>
  );
}
