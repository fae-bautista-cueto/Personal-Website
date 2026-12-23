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
import { SquiggleAccent } from '../SquiggleAccent';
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

const BOOKLET_SPOT_COLORS: Record<SidequestDeckId, { ink: string; label: string }> = {
  selah: { ink: '#2D3A8C', label: 'FOLIO 01 / PRODUCT' },
  'tiny-internet-gifts': { ink: '#E02B7A', label: 'FOLIO 02 / STUDIO' },
  ldr: { ink: '#E02B7A', label: 'FOLIO 03 / ARCHIVE' },
  'prose-and-poetry': { ink: '#C81D25', label: 'FOLIO 04 / CHAPBOOK' },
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
    // Card 02: Tiny Internet Gifts embeds TinyInternetGiftsArtifact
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

    const spot = BOOKLET_SPOT_COLORS[card.id];
    const isPoetryBooklet = card.id === 'prose-and-poetry';

    // Folded Indie Zine Cover / Stitched Poetry Booklet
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
        className={`relative flex min-h-[410px] cursor-pointer flex-col justify-between overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] shadow-[6px_6px_0_#111111] transition-shadow duration-200 select-none sm:min-h-[440px] ${
          isPoetryBooklet ? 'bg-[#111111] text-[#F6F4EF]' : 'bg-[#FFFFFF] text-[#111111]'
        }`}
      >
        {/* Subtle Stitched Zine Fold Spine Line along left edge */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-3 w-[1px] border-l border-dashed ${
            isPoetryBooklet ? 'border-[#C81D25]/80' : 'border-[#111111]/25'
          }`}
        />

        <div className="p-6 pl-7 sm:p-8 sm:pl-9">
          {/* Running Folio Header */}
          <div
            className={`flex items-center justify-between gap-3 border-b pb-3 ${
              isPoetryBooklet ? 'border-[#F6F4EF]/20' : 'border-[#111111]'
            }`}
          >
            <span
              className="font-mono-index text-[10px] font-medium tracking-[0.12em] uppercase"
              style={{ color: isPoetryBooklet ? '#E02B7A' : spot.ink }}
            >
              {spot.label}
            </span>
            <span
              className={`font-mono-index text-[10px] font-medium tabular-nums ${
                isPoetryBooklet ? 'text-[#F6F4EF]/70' : 'text-[#42403C]'
              }`}
            >
              NO. {card.index}
            </span>
          </div>

          {/* Oversized Cover Headline */}
          <h2 className="mt-5 font-serif text-[2.65rem] leading-[0.94] tracking-[-0.04em] sm:text-[3rem]">
            {card.title}
          </h2>
          <p
            className={`font-mono-index mt-2 text-[10px] tracking-[0.08em] uppercase ${
              isPoetryBooklet ? 'text-[#F6F4EF]/70' : 'text-[#42403C]'
            }`}
          >
            {card.subtitle}
          </p>

          {isPoetryBooklet && <div className="red-thread-rule mt-4" aria-hidden="true" />}

          <p
            className={`mt-4 max-w-[44ch] text-[13.5px] leading-[1.68] ${
              isPoetryBooklet ? 'text-[#F6F4EF]/85' : 'text-[#42403C]'
            }`}
          >
            {card.overview}
          </p>

          {/* Card-specific preview index */}
          {card.id === 'selah' && (
            <div className="mt-5 border-t border-[#111111]/15 pt-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {SELAH_DECK_DATA.actions.map((action) => (
                  <a
                    key={action.label}
                    href={action.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`font-mono-index inline-flex items-center gap-1.5 rounded-[2px] border border-[#111111] px-3 py-1.5 text-[10.5px] font-medium tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                      action.role === 'primary'
                        ? 'bg-[#2D3A8C] text-[#FFFFFF] border-[#2D3A8C] hover:bg-[#111111] hover:border-[#111111]'
                        : 'bg-[#F6F4EF] text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]'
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
            <div className="mt-5 divide-y divide-[#111111]/15 border-y border-[#111111]/20 text-xs">
              {LDR_DECK_DATA.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2 py-2">
                  <span className="truncate font-medium text-[#111111]">
                    <span className="font-mono-index mr-2 text-[10px] text-[#E02B7A]">
                      {item.index}
                    </span>
                    {item.title}
                  </span>
                  <span className="font-mono-index shrink-0 text-[9.5px] tracking-[0.06em] text-[#42403C] uppercase">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          )}

          {card.id === 'prose-and-poetry' && (
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#F6F4EF]/20 pt-4 text-xs">
              {PROSE_POETRY_COLLECTIONS.map((col) => (
                <div key={col.id} className="flex items-baseline justify-between gap-2 truncate">
                  <span className="truncate font-serif text-[16px] text-[#F6F4EF]">
                    {col.title}
                  </span>
                  <span className="font-mono-index shrink-0 text-[10px] tabular-nums text-[#C81D25]">
                    {col.pieces.length}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Booklet Footer Strip */}
        <div
          className={`flex items-center justify-between gap-3 border-t px-6 py-3.5 pl-7 sm:px-8 sm:pl-9 ${
            isPoetryBooklet
              ? 'border-[#F6F4EF]/20 bg-[#1A1918]'
              : 'border-[#111111] bg-[#F6F4EF]'
          }`}
        >
          <span
            className={`font-mono-index text-[10px] tracking-[0.08em] uppercase ${
              isPoetryBooklet ? 'text-[#F6F4EF]/65' : 'text-[#42403C]'
            }`}
          >
            {isFront ? 'CLICK COVER TO OPEN' : 'CLICK TO BRING FORWARD'}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openDeckCard(card.id);
            }}
            className={`font-mono-index inline-flex cursor-pointer items-center gap-1.5 text-[10.5px] font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 ${
              isPoetryBooklet
                ? 'text-[#FFFFFF] hover:text-[#E02B7A]'
                : 'text-[#111111] hover:text-[#E02B7A]'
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
      <div className="mx-auto max-w-[1160px] overflow-x-clip px-4 pt-20 pb-24 sm:px-8 sm:pt-24">
        {/* Top Running Zine Issue Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-2.5 font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#111111] uppercase">
          <span>ISSUE 01 · 04 / SIDEQUESTS</span>
          <span className="text-[#E02B7A]">ZINE ARCHIVE &amp; POETRY BOOKLETS</span>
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
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase shadow-[3px_3px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Card Stack</span>
              </button>
              <span className="font-mono-index text-[11px] tracking-[0.06em] tabular-nums text-[#42403C] uppercase">
                SIDEQUESTS / 01 SELAH
              </span>
            </div>

            <article className="overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[6px_6px_0_#2D3A8C]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] bg-[#2D3A8C] px-6 py-2.5 font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#FFFFFF] uppercase sm:px-10">
                <span>FOLIO 01 · {SELAH_DECK_DATA.kicker}</span>
                <span>LOVABLE BUILD</span>
              </div>

              <div className="p-7 sm:p-11">
                <div className="relative inline-block">
                  <h1 className="font-serif text-5xl leading-[0.95] tracking-[-0.04em] text-[#111111] sm:text-6xl lg:text-[4.5rem]">
                    {SELAH_DECK_DATA.title}
                  </h1>
                  <SquiggleAccent variant="underline" color="#2D3A8C" className="mt-1 h-3.5 w-32" />
                </div>

                <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.78] text-[#111111]/88">
                  {SELAH_DECK_DATA.overview}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {SELAH_DECK_DATA.actions.map((action) => (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-mono-index inline-flex items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] px-5 py-2.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${
                        action.role === 'primary'
                          ? 'bg-[#111111] text-[#FFFFFF] shadow-[3px_3px_0_#2D3A8C] hover:bg-[#2D3A8C]'
                          : 'bg-[#F6F4EF] text-[#111111] shadow-[3px_3px_0_#111111] hover:bg-[#111111] hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span>{action.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <div className="mt-9 border-t-[1.5px] border-[#111111] pt-7">
                  <p className="font-mono-index text-[10px] font-bold tracking-[0.14em] text-[#2D3A8C] uppercase">
                    Key Highlights
                  </p>
                  <ul className="mt-4 max-w-[52ch] space-y-2.5 text-sm leading-relaxed text-[#111111]/90">
                    {SELAH_DECK_DATA.highlights.map((item) => (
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
                </div>

                <div className="mt-9 border-t-[1.5px] border-[#111111] pt-7">
                  <p className="font-mono-index text-[10px] font-bold tracking-[0.14em] text-[#111111] uppercase">
                    Included in Selah
                  </p>
                  <div className="mt-4 divide-y divide-[#111111]/20 border-y border-[#111111]">
                    {SELAH_DECK_DATA.facets.map((facet, idx) => (
                      <div
                        key={facet.name}
                        className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                            <span className="font-mono-index text-[11px] font-bold tabular-nums text-[#2D3A8C]">
                              0{idx + 1}
                            </span>
                            <h2 className="font-serif text-2xl tracking-[-0.025em] text-[#111111]">
                              {facet.name}
                            </h2>
                            <span className="font-mono-index text-[10px] tracking-[0.06em] text-[#42403C] uppercase">
                              / {facet.role}
                            </span>
                          </div>
                          <p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-[#42403C]">
                            {facet.description}
                          </p>
                        </div>
                        <a
                          href={facet.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono-index inline-flex shrink-0 items-center gap-1 rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-3 py-1.5 text-[10.5px] font-medium tracking-[0.08em] text-[#111111] uppercase transition-colors hover:bg-[#2D3A8C] hover:text-[#FFFFFF] hover:border-[#2D3A8C]"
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
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase shadow-[3px_3px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Card Stack</span>
              </button>
              <span className="font-mono-index text-[11px] tracking-[0.06em] text-[#E02B7A] uppercase">
                SIDEQUESTS / 02 TINY INTERNET GIFTS · {TINY_INTERNET_GIFTS_HANDLE}
              </span>
            </div>

            <TinyInternetGiftsArtifact entry={TINY_INTERNET_GIFTS_ENTRY} variant="showcase" />

            <section className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-7 shadow-[4px_4px_0_#111111] sm:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#111111] pb-4">
                <div>
                  <p className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#E02B7A] uppercase">
                    BOUTIQUE DIGITAL KEEPSAKE STUDIO · PH ↔ FI
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl tracking-[-0.03em] text-[#111111] sm:text-4xl">
                    Seasonal Skins &amp; Custom Editions
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => openDeckCard('ldr')}
                  className="font-mono-index cursor-pointer text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase underline decoration-[#E02B7A] decoration-[1.5px] underline-offset-4 transition-colors hover:text-[#E02B7A]"
                >
                  See early PH ↔ FI prototypes in 03 LDR →
                </button>
              </div>

              <div className="mt-5 max-w-[52ch] space-y-3 text-sm leading-[1.78] text-[#42403C]">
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
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase shadow-[3px_3px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Card Stack</span>
              </button>
              <span className="font-mono-index text-[11px] tracking-[0.06em] text-[#42403C] uppercase">
                SIDEQUESTS / 03 LDR · {LDR_DECK_DATA.corridorLabel}
              </span>
            </div>

            <article className="overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[6px_6px_0_#111111]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] bg-[#F6F4EF] px-6 py-2.5 font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#111111] uppercase sm:px-10">
                <span className="text-[#E02B7A]">FOLIO 03 · {LDR_DECK_DATA.kicker}</span>
                <span>{LDR_DECK_DATA.items.length} PERSONAL BUILDS</span>
              </div>

              <div className="p-7 sm:p-11">
                <div className="relative inline-block">
                  <h1 className="font-serif text-4xl leading-[0.96] tracking-[-0.04em] text-[#111111] sm:text-5xl lg:text-[4rem]">
                    {LDR_DECK_DATA.title}
                  </h1>
                  <SquiggleAccent variant="underline" color="#E02B7A" className="mt-1 h-3.5 w-40" />
                </div>

                <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.78] text-[#42403C]">
                  {LDR_DECK_DATA.overview}
                </p>

                <div className="mt-8 divide-y divide-[#111111]/20 border-y-[1.5px] border-[#111111]">
                  {LDR_DECK_DATA.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <span className="font-mono-index text-xs font-bold tabular-nums text-[#E02B7A]">
                            {item.index}
                          </span>
                          <h2 className="font-serif text-2xl leading-snug tracking-[-0.025em] text-[#111111]">
                            {item.title}
                          </h2>
                          <span className="font-mono-index text-[10px] tracking-[0.08em] text-[#42403C] uppercase">
                            / {item.tag}
                          </span>
                        </div>
                        <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-[#42403C]">
                          {item.description}
                        </p>
                        <p className="font-mono-index mt-1.5 truncate text-[10px] text-[#42403C]/80">
                          {item.urlLabel} · {item.footnote}
                        </p>
                      </div>

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-index inline-flex shrink-0 items-center gap-1.5 self-start rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-[#111111] uppercase shadow-[2px_2px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E02B7A] hover:text-[#FFFFFF] sm:self-center whitespace-nowrap"
                      >
                        <span>open</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 text-xs text-[#42403C]">
                  <span>
                    These personal keepsakes grew into{' '}
                    <strong className="font-semibold text-[#111111]">Tiny Internet Gifts</strong>.
                  </span>
                  <button
                    type="button"
                    onClick={() => openDeckCard('tiny-internet-gifts')}
                    className="font-mono-index cursor-pointer text-[11px] font-medium tracking-[0.06em] text-[#E02B7A] uppercase underline decoration-[#E02B7A]/40 underline-offset-4 transition-colors hover:text-[#111111]"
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
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase shadow-[3px_3px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Card Stack</span>
              </button>

              <nav
                aria-label="Breadcrumb"
                className="font-mono-index flex flex-wrap items-center gap-1.5 text-[11px] tracking-[0.04em] text-[#42403C] uppercase"
              >
                <button
                  type="button"
                  onClick={() => navigateRoute({ view: 'stack' }, 'prose-and-poetry')}
                  className="cursor-pointer transition-colors hover:text-[#C81D25]"
                >
                  sidequests
                </button>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-[#111111]">prose &amp; poetry</span>
              </nav>
            </div>

            {/* High-Contrast Black & White Poetry Booklet Cover Spread */}
            <header className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] p-7 text-[#F6F4EF] shadow-[6px_6px_0_#C81D25] sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#C81D25] uppercase">
                    FOLIO 04 · POETRY &amp; PROSE BOOKLET
                  </p>
                  <h1 className="mt-2 font-serif text-5xl leading-[0.95] tracking-[-0.04em] text-[#FFFFFF] sm:text-6xl">
                    Four Collections
                  </h1>
                  <div className="red-thread-rule mt-4 max-w-xs" aria-hidden="true" />
                  <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[#F6F4EF]/80">
                    {PROSE_POETRY_COLLECTIONS.length} chapbooks · {TOTAL_PIECES} titled pieces.
                    Open any booklet below to read individual pages directly inside this room.
                  </p>
                </div>

                <a
                  href={WRITINGS_ARCHIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-[2px] border border-[#F6F4EF]/40 px-3.5 py-2 text-[10.5px] font-medium tracking-[0.08em] text-[#F6F4EF] uppercase transition-colors hover:border-[#C81D25] hover:bg-[#C81D25]"
                >
                  <span>Full archive on Notion</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </header>

            {/* 2x2 Folded Chapbook Covers Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PROSE_POETRY_COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() =>
                    navigateRoute({ view: 'poetry-collection', collectionId: col.id })
                  }
                  className="group relative flex cursor-pointer flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 pl-7 text-left shadow-[4px_4px_0_#111111] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#C81D25] sm:p-7 sm:pl-8"
                >
                  {/* Stitched Crimson Spine Thread */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3 w-[1px] border-l border-dashed border-[#C81D25]/65"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#111111]/15 pb-2.5 text-[10px]">
                      <span className="font-mono-index font-bold tracking-[0.12em] tabular-nums text-[#C81D25] uppercase">
                        CHAPBOOK {col.index}
                      </span>
                      <span className="font-mono-index tabular-nums text-[#42403C]">
                        {col.pieces.length} pieces
                        {col.publishedCount > 0 ? ` · ${col.publishedCount} in gallery` : ''}
                      </span>
                    </div>

                    <h2 className="mt-4 font-serif text-3xl leading-[1.02] tracking-[-0.03em] text-[#111111] transition-colors group-hover:text-[#C81D25]">
                      {col.title}
                    </h2>

                    <p className="mt-2.5 max-w-[44ch] text-sm leading-relaxed text-[#42403C]">
                      {col.moodLine}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#111111] pt-3.5 font-mono-index text-[10.5px] font-medium tracking-[0.08em] text-[#111111] uppercase">
                    <span>Open Chapbook</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#C81D25] transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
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
                className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase shadow-[3px_3px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Collections</span>
              </button>

              <nav
                aria-label="Breadcrumb"
                className="font-mono-index flex flex-wrap items-center gap-1.5 text-[11px] text-[#42403C]"
              >
                <button
                  type="button"
                  onClick={() => navigateRoute({ view: 'stack' }, 'prose-and-poetry')}
                  className="cursor-pointer transition-colors hover:text-[#C81D25]"
                >
                  sidequests
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => navigateRoute({ view: 'poetry-collections' })}
                  className="cursor-pointer transition-colors hover:text-[#C81D25]"
                >
                  prose &amp; poetry
                </button>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-[#111111]">{activeCollection.title}</span>
              </nav>
            </div>

            <article className="relative overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-7 pl-8 shadow-[6px_6px_0_#111111] sm:p-11 sm:pl-12">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-3.5 w-[1px] border-l border-dashed border-[#C81D25]/70"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-index text-[10px] tracking-[0.12em] uppercase">
                <span className="font-bold text-[#C81D25]">
                  CHAPBOOK {activeCollection.index} · CONTENTS
                </span>
                <span className="tabular-nums text-[#42403C]">
                  {activeCollection.pieces.length} pieces
                  {activeCollection.publishedCount > 0
                    ? ` · ${activeCollection.publishedCount} full text in gallery`
                    : ''}
                </span>
              </div>

              <h1 className="mt-3 font-serif text-4xl leading-[0.98] tracking-[-0.035em] text-[#111111] sm:text-5xl">
                {activeCollection.title}
              </h1>
              <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#42403C]">
                {activeCollection.moodLine}
              </p>

              <div className="red-thread-rule mt-6" aria-hidden="true" />

              {/* Crisp Printed Booklet Table of Contents */}
              <ol className="mt-4 divide-y divide-[#111111]/15 border-b border-[#111111]">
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
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors hover:bg-[#F6F4EF] sm:px-2"
                      >
                        <div className="flex min-w-0 items-baseline gap-4">
                          <span className="font-mono-index w-6 shrink-0 text-[11px] font-bold tabular-nums text-[#C81D25]">
                            {String(piece.indexInCollection + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate font-serif text-2xl tracking-[-0.02em] text-[#111111] transition-colors group-hover:text-[#C81D25]">
                            {piece.title}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <span
                            className={`font-mono-index hidden text-[10px] tracking-[0.08em] uppercase sm:inline ${
                              hasFullText ? 'font-medium text-[#C81D25]' : 'text-[#42403C]'
                            }`}
                          >
                            {hasFullText ? 'full text' : 'notion'}
                          </span>
                          <ChevronRight
                            className="h-4 w-4 text-[#111111] transition-transform group-hover:translate-x-0.5 group-hover:text-[#C81D25]"
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#42403C]">
                <span className="font-mono-index text-[10.5px] uppercase">
                  Select any title to open its reading page
                </span>
                <a
                  href={activeCollection.archiveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex items-center gap-1 text-[11px] font-medium text-[#111111] underline decoration-[#C81D25] underline-offset-4 transition-colors hover:text-[#C81D25]"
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
              className="mb-6 flex flex-wrap items-center gap-1.5 font-mono-index text-[11px] leading-relaxed text-[#42403C]"
            >
              <button
                type="button"
                onClick={() => navigateRoute({ view: 'stack' }, 'prose-and-poetry')}
                className="cursor-pointer transition-colors hover:text-[#C81D25]"
              >
                sidequests
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => navigateRoute({ view: 'poetry-collections' })}
                className="cursor-pointer transition-colors hover:text-[#C81D25]"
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
                className="cursor-pointer transition-colors hover:text-[#C81D25]"
              >
                {activeCollection.title}
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#111111]">{activePiece.title}</span>
            </nav>

            {/* Stitched Black-and-White Poetry Booklet Sheet with Crimson Thread */}
            <div className="relative overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-6 py-9 pl-8 shadow-[6px_6px_0_#111111] sm:px-14 sm:py-14 sm:pl-16">
              {/* Thin vertical crimson binding stitch */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-3.5 w-[1px] border-l border-dashed border-[#C81D25]"
              />

              {/* Crisp Running Page Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-index text-[10px] tracking-[0.12em] uppercase">
                <span className="font-bold tabular-nums text-[#C81D25]">
                  P. {String(activePiece.indexInCollection + 1).padStart(2, '0')} /{' '}
                  {String(activePiece.totalInCollection).padStart(2, '0')} ·{' '}
                  {activePiece.collectionTitle}
                </span>
                <span className="text-[#42403C]">
                  {activePiece.stanzas?.length ? 'IN PRINT' : 'NOTION ARCHIVE'}
                </span>
              </div>

              <div className="mt-6">
                <h1 className="font-serif text-5xl leading-[0.96] tracking-[-0.04em] text-[#111111] sm:text-[3.6rem]">
                  {activePiece.title}
                </h1>
              </div>

              {/* Thin Crimson Ink Thread Divider */}
              <div className="red-thread-rule mt-6" aria-hidden="true" />

              {/* Full Piece Text preserving line breaks and stanzas */}
              <div className="mt-9">
                {activePiece.stanzas && activePiece.stanzas.length > 0 ? (
                  <div className="max-w-[52ch] space-y-7 font-serif text-[21px] leading-[1.7] tracking-[-0.005em] text-[#111111] sm:text-[24px]">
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
                  <div className="border-[1.5px] border-dashed border-[#111111] bg-[#F6F4EF] px-6 py-8 text-center sm:px-8">
                    <p className="font-serif text-2xl tracking-[-0.02em] text-[#111111]">
                      Archived in Notion
                    </p>
                    <p className="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-[#42403C]">
                      The full text for{' '}
                      <span className="font-semibold text-[#111111]">{activePiece.title}</span>{' '}
                      currently lives in Faye&apos;s Notion writings archive.
                    </p>
                    <a
                      href={WRITINGS_ARCHIVE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-index mt-5 inline-flex items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-5 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#C81D25] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#C81D25]"
                    >
                      <span>Read full archive on Notion</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {/* Piece Footer Controls: Back to Collection + Prev / Next Piece */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t-[1.5px] border-[#111111] pt-6">
                <button
                  type="button"
                  onClick={() =>
                    navigateRoute({
                      view: 'poetry-collection',
                      collectionId: activeCollection.id,
                    })
                  }
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:text-[#C81D25] whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Collection</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepPiece(-1)}
                    disabled={activeCollection.pieces.length <= 1}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] disabled:opacity-40 whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev Piece</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPiece(1)}
                    disabled={activeCollection.pieces.length <= 1}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-[#FFFFFF] uppercase shadow-[2px_2px_0_#C81D25] transition-colors hover:bg-[#C81D25] hover:border-[#C81D25] disabled:opacity-40 whitespace-nowrap shrink-0"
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
        {/* DEFAULT VIEW: AUTOMATIC 4-CARD FOLDED ZINE STACK                 */}
        {/* ================================================================ */}
        {route.view === 'stack' && (
          <div key="sidequests-stack" className="animate-card-settle">
            {/* Oversized Editorial Zine Masthead */}
            <header className="mx-auto max-w-2xl text-center">
              <div className="relative inline-block">
                <h1 className="font-serif text-5xl leading-[0.94] tracking-[-0.04em] text-[#111111] sm:text-6xl lg:text-[4.25rem]">
                  Sidequests &amp; <em className="italic text-[#E02B7A]">Loose Notes</em>
                </h1>
                <SquiggleAccent variant="loop" color="#E02B7A" className="mx-auto -mt-1 h-7 w-36" />
              </div>

              <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-relaxed text-[#42403C]">
                Four folded folios — drag, click, or step through the deck to open each booklet
                inside.
              </p>
            </header>

            {/* Crisp Printed Direct Jump Tab Bar */}
            <nav aria-label="Jump to sidequest card" className="mt-6 flex justify-center">
              <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-1 shadow-[3px_3px_0_#111111]">
                {SIDEQUEST_DECK_CARDS.map((card, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`font-mono-index cursor-pointer rounded-[2px] px-3 py-1.5 text-[10.5px] tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#111111] font-medium text-[#FFFFFF]'
                          : 'text-[#42403C] hover:bg-[#F6F4EF] hover:text-[#111111]'
                      }`}
                    >
                      <span
                        className={`tabular-nums ${isActive ? 'text-[#E02B7A]' : 'text-[#42403C]'}`}
                      >
                        {card.index}
                      </span>{' '}
                      <span>{card.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Interactive Stacked Zine Deck Stage */}
            <section
              aria-label="Sidequests card stack"
              onPointerDown={handleDeckPointerDown}
              onPointerMove={handleDeckPointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className="relative mx-auto mt-6 flex min-h-[470px] w-full max-w-[920px] touch-pan-y items-center justify-center sm:min-h-[505px]"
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
                    ? 4
                    : offset === -1
                      ? -4
                      : 7;
                const scale = isFront ? 1 : absOffset === 1 ? 0.92 : 0.84;
                const opacity = isFront ? 1 : absOffset === 1 ? 0.86 : 0.48;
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

            {/* Crisp Prev / Counter / Next Print Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => stepDeck(-1)}
                className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-[#111111] uppercase shadow-[3px_3px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>

              <span className="font-mono-index min-w-[82px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3 py-2 text-center text-[11px] font-bold tabular-nums text-[#111111]">
                {activeDeckCard.index} / 0{SIDEQUEST_DECK_CARDS.length}
              </span>

              <button
                type="button"
                onClick={() => stepDeck(1)}
                className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-[#111111] uppercase shadow-[3px_3px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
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
