import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowLeft, ArrowUpRight, RotateCcw, X } from 'lucide-react';
import {
  SIDEQUEST_CATEGORIES,
  SIDEQUEST_ENTRIES,
  type SidequestCategory,
  type SidequestEntry,
} from '../../data/exhibitionData';

interface SidequestsViewProps {
  onBackToRoom: () => void;
  isExiting: boolean;
}

interface CollageLayoutSpec {
  leftPct: number;
  topPct: number;
  rotateDeg: number;
  depth: number;
  widthPx: number;
}

const COLLAGE_SLOTS: Record<string, CollageLayoutSpec> = {
  'quiet-brief-generator': { leftPct: 6, topPct: 8, rotateDeg: -2.4, depth: 1.0, widthPx: 300 },
  'clarity-as-kindness': { leftPct: 35, topPct: 5, rotateDeg: 1.6, depth: 1.4, widthPx: 315 },
  'light-on-travertine': { leftPct: 66, topPct: 10, rotateDeg: -1.8, depth: 0.9, widthPx: 290 },
  'sunday-index': { leftPct: 12, topPct: 48, rotateDeg: 2.1, depth: 1.3, widthPx: 295 },
  'between-two-rooms': { leftPct: 41, topPct: 46, rotateDeg: -1.5, depth: 0.8, widthPx: 310 },
  'inventory-of-small-engines': { leftPct: 69, topPct: 49, rotateDeg: 2.4, depth: 1.2, widthPx: 290 },
};

interface CardOffset {
  dx: number;
  dy: number;
}

export function SidequestsView({ onBackToRoom, isExiting }: SidequestsViewProps) {
  const [category, setCategory] = useState<SidequestCategory>('All');
  const [readerEntry, setReaderEntry] = useState<SidequestEntry | null>(null);
  const [offsets, setOffsets] = useState<Record<string, CardOffset>>({});
  const [zOrders, setZOrders] = useState<Record<string, number>>({});
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const topZRef = useRef(12);

  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    originDx: number;
    originDy: number;
    moved: boolean;
  } | null>(null);

  const filtered =
    category === 'All'
      ? SIDEQUEST_ENTRIES
      : SIDEQUEST_ENTRIES.filter((entry) => entry.category === category);

  const handleResetBoard = () => {
    setOffsets({});
    setZOrders({});
    topZRef.current = 12;
  };

  const handleBoardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  const handleCardPointerDown = (e: ReactPointerEvent<HTMLDivElement>, entry: SidequestEntry) => {
    e.stopPropagation();
    const cur = offsets[entry.id] ?? { dx: 0, dy: 0 };
    topZRef.current += 1;
    setZOrders((prev) => ({ ...prev, [entry.id]: topZRef.current }));

    dragRef.current = {
      id: entry.id,
      startX: e.clientX,
      startY: e.clientY,
      originDx: cur.dx,
      originDy: cur.dy,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>, entry: SidequestEntry) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== entry.id) return;
    const deltaX = e.clientX - drag.startX;
    const deltaY = e.clientY - drag.startY;
    if (Math.hypot(deltaX, deltaY) > 5) {
      drag.moved = true;
    }
    setOffsets((prev) => ({
      ...prev,
      [entry.id]: {
        dx: drag.originDx + deltaX,
        dy: drag.originDy + deltaY,
      },
    }));
  };

  const handleCardPointerUp = (e: ReactPointerEvent<HTMLDivElement>, entry: SidequestEntry) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== entry.id) return;
    const wasClick = !drag.moved;
    dragRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);

    if (wasClick) {
      setReaderEntry(entry);
    }
  };

  const getCardTone = (entry: SidequestEntry) => {
    if (entry.category === 'Poetry') {
      return 'border-[#292824] bg-[#292824] text-[#F6F1E8]';
    }
    if (entry.category === 'Prose') {
      return 'border-[#292824]/18 bg-[#F2E9DB] text-[#292824]';
    }
    return 'border-[#292824]/18 bg-[#FFFCF6] text-[#292824]';
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Sidequests — Tactile Floating Collage Canvas"
      className={`fixed inset-x-0 top-14 bottom-0 z-30 flex flex-col bg-[#F6F1E8]/88 transition-opacity duration-200 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Top Studio Collage Toolbar */}
      <div className="z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#292824]/12 bg-[#FFFCF6] px-4 py-3 sm:px-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBackToRoom}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#292824] transition-colors hover:text-[#B66D4C] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Room</span>
          </button>

          <span className="hidden text-xs text-[#292824]/30 sm:inline" aria-hidden="true">
            |
          </span>
          <span className="museum-caption hidden text-[#B66D4C] sm:inline">
            04 · Sidequests Board
          </span>
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label="Filter sidequests collage"
        >
          {SIDEQUEST_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setReaderEntry(null);
                }}
                className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#292824] text-[#FFFCF6]'
                    : 'text-[#292824]/70 hover:bg-[#F6F1E8] hover:text-[#292824]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleResetBoard}
          className="hidden cursor-pointer items-center gap-1.5 text-xs font-medium text-[#292824]/70 transition-colors hover:text-[#B66D4C] whitespace-nowrap shrink-0 md:inline-flex"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Board</span>
        </button>
      </div>

      {/* DESKTOP: Interactive Draggable Floating Collage Board */}
      <div
        onPointerMove={handleBoardPointerMove}
        className="relative hidden flex-1 overflow-hidden md:block"
        style={{
          backgroundImage: 'radial-gradient(rgba(41, 40, 36, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      >
        <p className="pointer-events-none absolute right-7 bottom-4 z-10 text-[11px] tracking-wide text-[#292824]/55">
          Drag cards to rearrange · Click any card to open reader
        </p>

        {filtered.map((entry, idx) => {
          const spec = COLLAGE_SLOTS[entry.id] ?? {
            leftPct: 12 + idx * 14,
            topPct: 14 + (idx % 2) * 34,
            rotateDeg: idx % 2 === 0 ? -1.5 : 1.5,
            depth: 1,
            widthPx: 300,
          };
          const offset = offsets[entry.id] ?? { dx: 0, dy: 0 };
          const zIndex = zOrders[entry.id] ?? 2 + idx;
          const isPoetry = entry.category === 'Poetry';
          const pxShiftX = -parallax.x * 8 * spec.depth;
          const pxShiftY = -parallax.y * 6 * spec.depth;

          return (
            <div
              key={entry.id}
              role="button"
              tabIndex={0}
              aria-label={`Open ${entry.title} (${entry.category})`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setReaderEntry(entry);
                }
              }}
              onPointerDown={(e) => handleCardPointerDown(e, entry)}
              onPointerMove={(e) => handleCardPointerMove(e, entry)}
              onPointerUp={(e) => handleCardPointerUp(e, entry)}
              className={`animate-facet-collage absolute cursor-grab select-none border p-5 shadow-[0_22px_50px_-24px_rgba(41,40,36,0.34)] transition-shadow hover:shadow-[0_28px_60px_-20px_rgba(41,40,36,0.42)] active:cursor-grabbing ${getCardTone(
                entry,
              )}`}
              style={{
                left: `${spec.leftPct}%`,
                top: `${spec.topPct}%`,
                width: `${spec.widthPx}px`,
                zIndex,
                animationDelay: `${idx * 45}ms`,
                transform: `translate3d(${(offset.dx + pxShiftX).toFixed(1)}px, ${(
                  offset.dy + pxShiftY
                ).toFixed(1)}px, 0) rotate(${spec.rotateDeg}deg)`,
              }}
            >
              {/* Tactile Corner Brass Pin Detail */}
              <span
                aria-hidden="true"
                className="mx-auto mb-3 block h-1.5 w-8 bg-[#B66D4C]/65"
              />

              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span
                  className={`museum-caption ${
                    isPoetry ? 'text-[#D99573]' : 'text-[#B66D4C]'
                  }`}
                >
                  {entry.category} · {entry.year}
                </span>
                <ArrowUpRight
                  className={`h-3.5 w-3.5 ${
                    isPoetry ? 'text-[#F6F1E8]/55' : 'text-[#292824]/45'
                  }`}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-2.5 font-serif text-2xl leading-snug">{entry.title}</h3>

              {entry.category === 'Projects' && (
                <svg
                  viewBox="0 0 240 44"
                  className="mt-3 w-full border-y border-[#E6DCCE] py-1.5"
                  aria-hidden="true"
                >
                  <line x1="6" y1="22" x2="234" y2="22" stroke="#E6DCCE" strokeWidth="1" />
                  <rect x="14" y="10" width="54" height="24" fill="#F6F1E8" stroke="#B66D4C" strokeWidth="1" />
                  <rect x="92" y="10" width="56" height="24" fill="#292824" />
                  <rect x="172" y="10" width="54" height="24" fill="#F6F1E8" stroke="#85866D" strokeWidth="1" />
                </svg>
              )}

              <p
                className={`mt-3 text-xs leading-relaxed ${
                  isPoetry
                    ? 'font-serif text-sm italic text-[#F6F1E8]/85'
                    : 'text-[#292824]/75'
                }`}
              >
                {entry.excerpt}
              </p>

              <p
                className={`mt-4 border-t pt-2.5 text-[11px] ${
                  isPoetry
                    ? 'border-[#F6F1E8]/15 text-[#F6F1E8]/55'
                    : 'border-[#292824]/10 text-[#85866D]'
                }`}
              >
                {entry.medium} · {entry.readTime}
              </p>
            </div>
          );
        })}
      </div>

      {/* MOBILE: Clean Tappable Editorial Deck */}
      <div className="drawer-scroll flex-1 space-y-4 overflow-y-auto p-4 md:hidden">
        {filtered.map((entry, idx) => {
          const isPoetry = entry.category === 'Poetry';
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setReaderEntry(entry)}
              className={`block w-full cursor-pointer border p-5 text-left shadow-[0_14px_34px_-18px_rgba(41,40,36,0.28)] ${getCardTone(
                entry,
              )}`}
              style={{ transform: `rotate(${idx % 2 === 0 ? -0.6 : 0.6}deg)` }}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className={`museum-caption ${isPoetry ? 'text-[#D99573]' : 'text-[#B66D4C]'}`}>
                  {entry.category} · {entry.year}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </div>
              <h3 className="mt-2 font-serif text-2xl">{entry.title}</h3>
              <p className={`mt-2 text-xs leading-relaxed ${isPoetry ? 'opacity-80' : 'opacity-75'}`}>
                {entry.excerpt}
              </p>
            </button>
          );
        })}
      </div>

      {/* In-Place Reader Card Overlay */}
      {readerEntry && (
        <div
          onClick={() => setReaderEntry(null)}
          className="fixed inset-x-0 top-14 bottom-0 z-40 flex items-center justify-center bg-[#292824]/45 p-4 sm:p-8"
        >
          <article
            onClick={(e) => e.stopPropagation()}
            className="animate-facet-rise flex max-h-full w-full max-w-[680px] flex-col overflow-hidden border border-[#292824]/20 bg-[#FFFCF6] shadow-[0_32px_80px_-24px_rgba(41,40,36,0.45)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E6DCCE] bg-[#F6F1E8] px-5 py-3.5 sm:px-8">
              <div className="flex items-center gap-2 text-xs text-[#85866D]">
                <span className="museum-caption text-[#B66D4C]">{readerEntry.category}</span>
                <span aria-hidden="true">·</span>
                <span>{readerEntry.medium}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{readerEntry.year}</span>
              </div>

              <button
                type="button"
                onClick={() => setReaderEntry(null)}
                aria-label="Close reader card"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#292824]/20 bg-[#FFFCF6] text-[#292824] transition-colors hover:border-[#292824] hover:bg-[#292824] hover:text-[#FFFCF6]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="drawer-scroll flex-1 overflow-y-auto px-6 py-7 sm:px-10 sm:py-9">
              <h2 className="font-serif text-3xl leading-tight text-[#292824] sm:text-4xl">
                {readerEntry.title}
              </h2>
              <p className="mt-2.5 text-sm italic text-[#292824]/65">{readerEntry.excerpt}</p>

              <div
                className={`mt-7 border-t border-[#E6DCCE] pt-6 ${
                  readerEntry.category === 'Poetry' ? 'space-y-6' : 'space-y-5'
                }`}
              >
                {readerEntry.body.map((block, idx) =>
                  readerEntry.category === 'Poetry' ? (
                    <p
                      key={idx}
                      className="whitespace-pre-line font-serif text-lg leading-[1.9] italic text-[#292824]/90"
                    >
                      {block}
                    </p>
                  ) : (
                    <p
                      key={idx}
                      className={`text-[15px] leading-[1.85] text-[#292824]/85 ${
                        idx === 0 ? 'editorial-dropcap' : ''
                      }`}
                    >
                      {block}
                    </p>
                  ),
                )}
              </div>

              {readerEntry.footnote && (
                <p className="mt-8 border-t border-[#E6DCCE] pt-4 text-xs italic text-[#85866D]">
                  Note: {readerEntry.footnote}
                </p>
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
