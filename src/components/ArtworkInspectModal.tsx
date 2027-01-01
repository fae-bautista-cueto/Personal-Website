import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { prefersReducedMotion } from '../three/webglUtils';

export interface ArtworkSourceRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface ArtworkInspectItem {
  src: string;
  alt: string;
}

export interface OpenArtworkInspectOptions {
  src: string;
  alt: string;
  sourceRect?: ArtworkSourceRect | null;
  items?: ArtworkInspectItem[];
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
}

interface ArtworkInspectContextValue {
  isOpen: boolean;
  openInspect: (options: OpenArtworkInspectOptions) => void;
  closeInspect: () => void;
}

const ArtworkInspectContext = createContext<ArtworkInspectContextValue>({
  isOpen: false,
  openInspect: () => {},
  closeInspect: () => {},
});

export function useArtworkInspect(): ArtworkInspectContextValue {
  return useContext(ArtworkInspectContext);
}

interface ArtworkInspectSurfaceProps {
  items: ArtworkInspectItem[];
  activeIndex: number;
  sourceRect?: ArtworkSourceRect | null;
  onChangeIndex?: (nextIndex: number) => void;
  onClose: () => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4.5;
const DOUBLE_CLICK_ZOOM = 2;

export function ArtworkInspectSurface({
  items,
  activeIndex,
  sourceRect,
  onChangeIndex,
  onClose,
}: ArtworkInspectSurfaceProps) {
  const safeIndex = Math.max(0, Math.min(activeIndex, Math.max(0, items.length - 1)));
  const currentItem = items[safeIndex] ?? null;

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [phase, setPhase] = useState<'entering' | 'open' | 'closing'>(() =>
    prefersReducedMotion() ? 'open' : 'entering',
  );
  const [isZoomed, setIsZoomed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Live zoom & pan physics stored in refs for silky 60fps pointer/wheel updates
  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const initialIndexRef = useRef(safeIndex);
  const closingRef = useRef(false);

  // Active pointers map for single-finger drag + two-finger pinch-to-zoom
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0, moved: 0 });
  const pinchStartRef = useRef<{
    dist: number;
    zoom: number;
    panX: number;
    panY: number;
    midX: number;
    midY: number;
  } | null>(null);
  const hadPinchRef = useRef(false);
  const lastTapRef = useRef<{ time: number; x: number; y: number } | null>(null);

  const computeBaseBox = useCallback(() => {
    const vw =
      viewportRef.current?.clientWidth ||
      window.visualViewport?.width ||
      window.innerWidth;
    const vh =
      viewportRef.current?.clientHeight ||
      window.visualViewport?.height ||
      window.innerHeight;
    const padX = vw < 640 ? 20 : 56;
    const padY = vh < 640 ? 28 : 48;
    const maxW = Math.max(120, vw - padX * 2);
    const maxH = Math.max(120, vh - padY * 2);

    const img = imgRef.current;
    const natW = img?.naturalWidth || 0;
    const natH = img?.naturalHeight || 0;

    if (natW > 0 && natH > 0) {
      const ratio = Math.min(maxW / natW, maxH / natH);
      return { w: natW * ratio, h: natH * ratio, vw, vh };
    }

    if (sourceRect && sourceRect.width > 0 && sourceRect.height > 0) {
      const ratio = Math.min(maxW / sourceRect.width, maxH / sourceRect.height);
      return { w: sourceRect.width * ratio, h: sourceRect.height * ratio, vw, vh };
    }

    return { w: Math.min(maxW, maxH * 1.33), h: Math.min(maxH, maxW * 0.75), vw, vh };
  }, [sourceRect]);

  const computeOriginTransform = useCallback(() => {
    if (!sourceRect || sourceRect.width < 8 || sourceRect.height < 8) {
      return 'translate3d(0px, 0px, 0px) scale(0.92)';
    }
    const { w, h, vw, vh } = computeBaseBox();
    const srcCx = sourceRect.left + sourceRect.width / 2;
    const srcCy = sourceRect.top + sourceRect.height / 2;
    const dx = srcCx - vw / 2;
    const dy = srcCy - vh / 2;
    const sx = Math.max(0.08, Math.min(1.1, sourceRect.width / Math.max(1, w)));
    const sy = Math.max(0.08, Math.min(1.1, sourceRect.height / Math.max(1, h)));
    const s = Math.min(sx, sy);
    return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px) scale(${s.toFixed(4)})`;
  }, [computeBaseBox, sourceRect]);

  const clampPan = useCallback(
    (x: number, y: number, zoom: number) => {
      if (zoom <= 1.01) return { x: 0, y: 0 };
      const { w, h, vw, vh } = computeBaseBox();
      const scaledW = w * zoom;
      const scaledH = h * zoom;
      const maxX = Math.max(0, (scaledW - Math.min(vw * 0.92, scaledW)) / 2 + Math.max(0, (scaledW - w) * 0.12));
      const maxY = Math.max(0, (scaledH - Math.min(vh * 0.92, scaledH)) / 2 + Math.max(0, (scaledH - h) * 0.12));
      const boundX = Math.max(maxX, Math.max(0, (scaledW - vw) / 2 + 48));
      const boundY = Math.max(maxY, Math.max(0, (scaledH - vh) / 2 + 48));
      return {
        x: Math.max(-boundX, Math.min(boundX, x)),
        y: Math.max(-boundY, Math.min(boundY, y)),
      };
    },
    [computeBaseBox],
  );

  const applyTransform = useCallback(
    (zoom: number, x: number, y: number, animated: boolean) => {
      const el = frameRef.current;
      if (!el) return;
      el.style.transition =
        animated && !prefersReducedMotion()
          ? 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease-out'
          : 'none';
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px) scale(${zoom.toFixed(4)})`;
      zoomRef.current = zoom;
      panRef.current = { x, y };
      setIsZoomed(zoom > 1.02);
    },
    [],
  );

  const resetZoom = useCallback(
    (animated = true) => {
      applyTransform(1, 0, 0, animated);
    },
    [applyTransform],
  );

  // Trigger smooth FLIP zoom-in on mount
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.transition = 'none';
      el.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
      el.style.opacity = '1';
      setPhase('open');
      return;
    }

    el.style.transition = 'none';
    el.style.transform = computeOriginTransform();
    el.style.opacity = '0.88';

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        if (!frameRef.current || closingRef.current) return;
        frameRef.current.style.transition =
          'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease-out';
        frameRef.current.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
        frameRef.current.style.opacity = '1';
        setPhase('open');
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [computeOriginTransform]);

  // Reset zoom cleanly whenever switching between plates
  useEffect(() => {
    if (phase === 'open') {
      resetZoom(false);
    }
  }, [safeIndex, phase, resetZoom]);

  // Lock body scroll while open
  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, []);

  const triggerClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    if (prefersReducedMotion()) {
      onClose();
      return;
    }

    setPhase('closing');
    const el = frameRef.current;
    if (el) {
      const samePlate = safeIndex === initialIndexRef.current;
      el.style.transition =
        'transform 230ms cubic-bezier(0.32, 0.08, 0.24, 1), opacity 210ms ease-in';
      el.style.transform = samePlate
        ? computeOriginTransform()
        : 'translate3d(0px, 0px, 0px) scale(0.93)';
      el.style.opacity = '0';
    }

    window.setTimeout(() => {
      onClose();
    }, 235);
  }, [computeOriginTransform, onClose, safeIndex]);

  const stepPlate = useCallback(
    (delta: -1 | 1) => {
      if (!onChangeIndex || items.length <= 1) return;
      const next = (safeIndex + delta + items.length) % items.length;
      onChangeIndex(next);
    },
    [items.length, onChangeIndex, safeIndex],
  );

  // Capture-phase keyboard handler so Escape closes ONLY the inspection view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        triggerClose();
        return;
      }
      if (items.length > 1 && onChangeIndex) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          e.stopImmediatePropagation();
          stepPlate(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          e.stopImmediatePropagation();
          stepPlate(1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [items.length, onChangeIndex, stepPlate, triggerClose]);

  const zoomAtPoint = useCallback(
    (targetZoom: number, clientX: number, clientY: number, animated: boolean) => {
      const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, targetZoom));
      if (clampedZoom <= 1.02) {
        applyTransform(1, 0, 0, animated);
        return;
      }

      const prevZoom = zoomRef.current;
      const prevPan = panRef.current;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const offsetX = clientX - cx;
      const offsetY = clientY - cy;

      const scaleRatio = clampedZoom / prevZoom;
      const nextX = offsetX - (offsetX - prevPan.x) * scaleRatio;
      const nextY = offsetY - (offsetY - prevPan.y) * scaleRatio;
      const bounded = clampPan(nextX, nextY, clampedZoom);

      applyTransform(clampedZoom, bounded.x, bounded.y, animated);
    },
    [applyTransform, clampPan],
  );

  // Non-passive wheel listener for smooth scroll-to-zoom anchored at cursor
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (closingRef.current) return;

      const delta = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaY;
      const factor = Math.exp(-delta * 0.0022);
      const nextZoom = zoomRef.current * factor;
      zoomAtPoint(nextZoom, e.clientX, e.clientY, false);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomAtPoint]);

  const handleToggleDoubleZoom = useCallback(
    (clientX: number, clientY: number) => {
      if (closingRef.current) return;
      if (zoomRef.current > 1.08) {
        resetZoom(true);
      } else {
        zoomAtPoint(DOUBLE_CLICK_ZOOM, clientX, clientY, true);
      }
    },
    [resetZoom, zoomAtPoint],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button')) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2) {
      hadPinchRef.current = true;
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchStartRef.current = {
        dist: Math.max(10, dist),
        zoom: zoomRef.current,
        panX: panRef.current.x,
        panY: panRef.current.y,
        midX: (pts[0].x + pts[1].x) / 2,
        midY: (pts[0].y + pts[1].y) / 2,
      };
      setIsDragging(true);
      return;
    }

    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: panRef.current.x,
      panY: panRef.current.y,
      moved: 0,
    };

    if (zoomRef.current > 1.02) {
      setIsDragging(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;

      const start = pinchStartRef.current;
      const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, start.zoom * (dist / start.dist)));
      if (nextZoom <= 1.02) {
        applyTransform(1, 0, 0, false);
        return;
      }

      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const scaleRatio = nextZoom / start.zoom;
      const rawX = (midX - cx) - (start.midX - cx - start.panX) * scaleRatio;
      const rawY = (midY - cy) - (start.midY - cy - start.panY) * scaleRatio;
      const bounded = clampPan(rawX, rawY, nextZoom);
      applyTransform(nextZoom, bounded.x, bounded.y, false);
      return;
    }

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current.moved = Math.max(dragStartRef.current.moved, Math.hypot(dx, dy));

    if (zoomRef.current > 1.02 && pointersRef.current.size === 1) {
      const bounded = clampPan(
        dragStartRef.current.panX + dx,
        dragStartRef.current.panY + dy,
        zoomRef.current,
      );
      applyTransform(zoomRef.current, bounded.x, bounded.y, false);
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    const wasTracked = pointersRef.current.has(e.pointerId);
    pointersRef.current.delete(e.pointerId);

    const wasPinch = hadPinchRef.current;
    if (pointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      setIsDragging(false);
      hadPinchRef.current = false;
    }

    if (!wasTracked || e.type === 'pointercancel' || wasPinch || pointersRef.current.size > 0) {
      return;
    }

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    // Single-finger horizontal swipe switches gallery plates cleanly when unzoomed
    if (
      zoomRef.current <= 1.02 &&
      items.length > 1 &&
      onChangeIndex &&
      Math.abs(dx) > 52 &&
      Math.abs(dx) > Math.abs(dy) * 1.35
    ) {
      stepPlate(dx < 0 ? 1 : -1);
      lastTapRef.current = null;
      return;
    }

    // Touch double-tap detection
    if (e.pointerType === 'touch' && dragStartRef.current.moved < 12) {
      const now = performance.now();
      const prev = lastTapRef.current;
      if (prev && now - prev.time < 300 && Math.hypot(e.clientX - prev.x, e.clientY - prev.y) < 36) {
        lastTapRef.current = null;
        handleToggleDoubleZoom(e.clientX, e.clientY);
        return;
      }
      lastTapRef.current = { time: now, x: e.clientX, y: e.clientY };
    }

    // Clicking or tapping outside the artwork closes cleanly
    const tapLimit = e.pointerType === 'touch' ? 12 : 6;
    if (dragStartRef.current.moved < tapLimit) {
      const target = e.target as HTMLElement | null;
      if (target && !target.closest('[data-artwork-stage="true"]') && !target.closest('button')) {
        triggerClose();
      }
    }
  };

  if (!currentItem || typeof document === 'undefined') return null;

  const backdropVisible = phase === 'open';

  return createPortal(
    <div
      ref={viewportRef}
      role="dialog"
      aria-modal="true"
      aria-label="Inspect artwork"
      data-protected-media="true"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      className={`fixed inset-0 z-[120] flex items-center justify-center overflow-hidden select-none touch-none transition-colors duration-300 ease-out ${
        backdropVisible ? 'bg-[#100E0C]/92' : 'bg-[#100E0C]/0'
      }`}
      style={{
        backdropFilter: backdropVisible ? 'blur(8px)' : 'blur(0px)',
        WebkitBackdropFilter: backdropVisible ? 'blur(8px)' : 'blur(0px)',
      }}
    >
      {/* Minimal unobtrusive close icon button (zero text labels) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          triggerClose();
        }}
        aria-label="Close inspection view"
        className={`fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FAF8F5]/16 bg-[#1C1917]/65 text-[#FAF8F5]/85 transition-all duration-200 hover:border-[#FAF8F5]/38 hover:bg-[#1C1917]/90 hover:text-[#FAF8F5] sm:top-5 sm:right-5 sm:h-10 sm:w-10 ${
          backdropVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <X className="h-4.5 w-4.5" strokeWidth={1.75} aria-hidden="true" />
      </button>

      {/* Optional icon-only gallery plate arrows (strictly zero text overlays) */}
      {items.length > 1 && onChangeIndex && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepPlate(-1);
            }}
            aria-label="Previous artwork"
            className={`fixed top-1/2 left-[max(0.75rem,env(safe-area-inset-left))] z-30 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF8F5]/16 bg-[#1C1917]/60 text-[#FAF8F5]/85 transition-all duration-200 hover:border-[#FAF8F5]/38 hover:bg-[#1C1917]/90 hover:text-[#FAF8F5] sm:left-6 sm:h-10 sm:w-10 ${
              backdropVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepPlate(1);
            }}
            aria-label="Next artwork"
            className={`fixed top-1/2 right-[max(0.75rem,env(safe-area-inset-right))] z-30 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF8F5]/16 bg-[#1C1917]/60 text-[#FAF8F5]/85 transition-all duration-200 hover:border-[#FAF8F5]/38 hover:bg-[#1C1917]/90 hover:text-[#FAF8F5] sm:right-6 sm:h-10 sm:w-10 ${
              backdropVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </>
      )}

      {/* Pure visual zoomed artwork stage with subtle museum lighting shadow & protective shield */}
      <div
        ref={frameRef}
        data-artwork-stage="true"
        onDoubleClick={(e) => {
          e.stopPropagation();
          handleToggleDoubleZoom(e.clientX, e.clientY);
        }}
        className={`relative flex max-h-[88dvh] max-w-[92vw] items-center justify-center will-change-transform ${
          isDragging ? 'cursor-grabbing' : isZoomed ? 'cursor-grab' : 'cursor-zoom-in'
        }`}
      >
        <img
          ref={imgRef}
          src={currentItem.src}
          alt={currentItem.alt}
          draggable={false}
          referrerPolicy="no-referrer"
          decoding="async"
          className="pointer-events-none block max-h-[88dvh] max-w-[92vw] rounded-[3px] object-contain shadow-[0_28px_80px_rgba(0,0,0,0.62)] select-none"
        />
        {/* Subtle unobtrusive protective glass overlay layer so right-click/drag never directly exposes the raw <img> */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[3px] ring-1 ring-inset ring-[#FAF8F5]/8"
          style={{
            background:
              'radial-gradient(ellipse 90% 90% at 50% 45%, rgba(255,252,245,0.015) 0%, rgba(16,14,12,0.04) 100%)',
          }}
        />
      </div>
    </div>,
    document.body,
  );
}

export function ArtworkInspectProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<{
    items: ArtworkInspectItem[];
    activeIndex: number;
    sourceRect: ArtworkSourceRect | null;
    onIndexChange?: (idx: number) => void;
  } | null>(null);

  const openInspect = useCallback((options: OpenArtworkInspectOptions) => {
    const items =
      options.items && options.items.length > 0
        ? options.items
        : [{ src: options.src, alt: options.alt }];
    const activeIndex = options.activeIndex ?? 0;
    setSession({
      items,
      activeIndex,
      sourceRect: options.sourceRect ?? null,
      onIndexChange: options.onIndexChange,
    });
  }, []);

  const closeInspect = useCallback(() => {
    setSession(null);
  }, []);

  const handleIndexChange = useCallback((nextIdx: number) => {
    setSession((prev) => {
      if (!prev) return null;
      prev.onIndexChange?.(nextIdx);
      return { ...prev, activeIndex: nextIdx };
    });
  }, []);

  const value = useMemo(
    () => ({
      isOpen: Boolean(session),
      openInspect,
      closeInspect,
    }),
    [session, openInspect, closeInspect],
  );

  return (
    <ArtworkInspectContext.Provider value={value}>
      {children}
      {session && (
        <ArtworkInspectSurface
          items={session.items}
          activeIndex={session.activeIndex}
          sourceRect={session.sourceRect}
          onChangeIndex={session.items.length > 1 ? handleIndexChange : undefined}
          onClose={closeInspect}
        />
      )}
    </ArtworkInspectContext.Provider>
  );
}
