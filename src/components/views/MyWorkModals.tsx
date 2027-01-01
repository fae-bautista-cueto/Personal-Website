import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
  Wrench,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  ABOUT_ME_DATA,
  type WorkArtifactItem,
  type WorkCaseStudy,
} from '../../data/exhibitionData';
import {
  ArtworkInspectSurface,
  type ArtworkSourceRect,
} from '../ArtworkInspectModal';
import { ExhibitImage } from '../ExhibitImage';

export interface CaseStudySpreadModalProps {
  study: WorkCaseStudy;
  index: number;
  total: number;
  prevStudyTitle?: string;
  nextStudyTitle?: string;
  onStepProject: (delta: -1 | 1) => void;
  onClose: () => void;
  lightboxOpen: boolean;
  onLightboxOpenChange: (open: boolean) => void;
}

function getStudyPlates(study: WorkCaseStudy): WorkArtifactItem[] {
  const galleryPlates = study.artifactsGallery.filter((a) => Boolean(a.image));
  if (galleryPlates.length > 0) return galleryPlates;
  if (study.image) {
    return [
      {
        id: `${study.id}-cover`,
        title: study.client,
        type: study.role,
        caption: study.scope,
        image: study.image,
        imageAlt: study.imageAlt,
      },
    ];
  }
  return [];
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function CaseStudySpreadModal({
  study,
  index,
  total,
  prevStudyTitle,
  nextStudyTitle,
  onStepProject,
  onClose,
  lightboxOpen,
  onLightboxOpenChange,
}: CaseStudySpreadModalProps) {
  const plates = useMemo(() => getStudyPlates(study), [study]);
  const [slideIdx, setSlideIdx] = useState(0);
  const [showFullNotes, setShowFullNotes] = useState(false);
  const [lightboxOriginRect, setLightboxOriginRect] = useState<ArtworkSourceRect | null>(null);
  const previewFrameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSlideIdx(0);
    setShowFullNotes(false);
    setLightboxOriginRect(null);
  }, [study.id]);

  const safeSlideIdx = Math.min(slideIdx, Math.max(0, plates.length - 1));
  const activePlate = plates[safeSlideIdx] ?? null;

  const stepSlide = (delta: -1 | 1) => {
    if (plates.length <= 1) return;
    setSlideIdx((prev) => (prev + delta + plates.length) % plates.length);
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (lightboxOpen) {
          onLightboxOpenChange(false);
        } else {
          onClose();
        }
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (lightboxOpen) {
          stepSlide(-1);
        } else if (plates.length > 1) {
          stepSlide(-1);
        } else if (total > 1) {
          onStepProject(-1);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (lightboxOpen) {
          stepSlide(1);
        } else if (plates.length > 1) {
          stepSlide(1);
        } else if (total > 1) {
          onStepProject(1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxOpen, onLightboxOpenChange, onClose, plates.length, total, onStepProject]);

  const modalBody = (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Case Study — ${study.client}`}
        onClick={onClose}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1C1917]/50 p-2.5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-[6px] sm:p-6"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="animate-modal-rise museum-paper-surface flex h-full max-h-[92dvh] w-full max-w-[1220px] flex-col overflow-hidden rounded-[12px] border border-[#1C1917]/14 shadow-[0_24px_64px_rgba(28,25,23,0.18)]"
        >
          {/* Compact Top Archival Header Strip */}
          <div className="flex shrink-0 items-center justify-between gap-2.5 border-b border-[#1C1917]/10 bg-[#EDE9E1]/60 px-4 py-2.5 sm:px-7 sm:py-3">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 font-mono-index text-[10px] tracking-[0.14em] uppercase sm:gap-x-2.5">
              <span className="tabular-nums text-[#7C4A42]">
                {pad2(index + 1)} / {pad2(total)}
              </span>
              <span aria-hidden="true" className="text-[#1C1917]/25">
                ·
              </span>
              <span className="truncate font-medium text-[#1C1917]">{study.client}</span>
              <span className="hidden text-[#78716C] sm:inline">
                · {study.accession} · {study.year}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="font-mono-index inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#1C1917]/14 bg-[#FAF8F5] px-3 py-1 text-[10px] tracking-[0.12em] text-[#57534E] uppercase transition-colors hover:border-[#1C1917]/32 hover:text-[#1C1917] sm:min-h-[34px] sm:min-w-0 sm:px-3.5"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Two-Column Desktop Single-Screen Spread */}
          <div className="page-scroll grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
            {/* LEFT COLUMN: Scannable Editorial Brief + Optional Full Notes Toggle */}
            <div className="page-scroll flex flex-col justify-between border-b border-[#1C1917]/10 bg-[#FAF8F5] p-5 sm:p-8 lg:col-span-5 lg:h-full lg:overflow-y-auto lg:border-r lg:border-b-0">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono-index text-[10px] tracking-[0.14em] uppercase">
                  <span className="tabular-nums text-[#7C4A42]">Project {pad2(index + 1)}</span>
                  <span aria-hidden="true" className="text-[#1C1917]/25">
                    ·
                  </span>
                  <span className="text-[#78716C]">{study.year}</span>
                </div>

                <h2 className="font-serif mt-2.5 text-[1.65rem] leading-[1.1] font-normal tracking-[-0.015em] text-[#1C1917] sm:mt-3 sm:text-[2.25rem]">
                  {study.title}
                </h2>

                <p className="mt-2 font-mono-index text-[10.5px] tracking-[0.1em] text-[#3F5240] uppercase">
                  {study.role}
                </p>

                <p className="mt-4 text-base leading-[1.75] text-[#57534E] sm:text-[14px]">
                  {study.impactSummary}
                </p>

                {/* Short bulleted deliverables & outcomes */}
                <div className="mt-5 border-t border-[#1C1917]/10 pt-4">
                  <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
                    Key Deliverables &amp; Outcomes
                  </p>
                  <ul className="mt-3 space-y-2 text-base leading-[1.6] text-[#57534E] sm:text-[13.5px]">
                    {study.impactHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#3F5240] sm:mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expandable Full Case Study Notes */}
                <div className="mt-5 border-t border-[#1C1917]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowFullNotes((prev) => !prev)}
                    aria-expanded={showFullNotes}
                    className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#EDE9E1]/60 px-4 py-1.5 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 hover:bg-[#EDE9E1] sm:min-h-0"
                  >
                    <span>{showFullNotes ? 'Hide full notes −' : 'Read full notes +'}</span>
                    {showFullNotes ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  {showFullNotes && (
                    <div className="mt-4 space-y-4 rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/40 p-4.5 text-[15px] leading-[1.72] text-[#57534E] sm:text-[13px]">
                      <div>
                        <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#1C1917] uppercase">
                          Engagement Scope
                        </p>
                        <p className="mt-1">{study.scope}</p>
                      </div>

                      <div>
                        <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#395261] uppercase">
                          01 · Context &amp; Tension
                        </p>
                        <p className="mt-1">{study.context}</p>
                      </div>

                      <div>
                        <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#7C4A42] uppercase">
                          02 · System &amp; Execution
                        </p>
                        <p className="mt-1">{study.systemExecution}</p>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5 font-mono-index text-[10px] tracking-[0.14em] text-[#1C1917] uppercase">
                          <Layers className="h-3 w-3 text-[#3F5240]" aria-hidden="true" />
                          <span>Core Workflows &amp; SOPs</span>
                        </div>
                        <ul className="mt-2 space-y-1.5 text-[12.5px] text-[#57534E]">
                          {study.workflows.map((wf, wIdx) => (
                            <li key={wf} className="flex items-start gap-2">
                              <span className="font-mono-index text-[10px] tabular-nums text-[#7C4A42]">
                                0{wIdx + 1}
                              </span>
                              <span>{wf}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5 font-mono-index text-[10px] tracking-[0.14em] text-[#1C1917] uppercase">
                          <Wrench className="h-3 w-3 text-[#395261]" aria-hidden="true" />
                          <span>Tools &amp; Stack</span>
                        </div>
                        <p className="font-mono-index mt-1 text-[11px] leading-relaxed text-[#78716C]">
                          {study.tools.join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Quiet Tags + Live Link CTA pinned at bottom of left column */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C1917]/10 pt-4">
                <span className="font-mono-index text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
                  {study.tags.join(' · ')}
                </span>

                <a
                  href={ABOUT_ME_DATA.calendlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-[10px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 sm:min-h-0"
                >
                  <span>Book a 30-min Call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: Single Primary Image Viewer + Carousel Controls + Thumbnail Strip */}
            <div className="page-scroll flex flex-col justify-center bg-[#EDE9E1]/55 p-4 sm:p-7 lg:col-span-7 lg:h-full lg:overflow-y-auto">
              {activePlate ? (
                <div className="mx-auto flex w-full max-w-[680px] flex-col gap-3.5">
                  {/* Primary Single Image Frame */}
                  <button
                    type="button"
                    onClick={() => {
                      const rect = previewFrameRef.current?.getBoundingClientRect();
                      setLightboxOriginRect(
                        rect
                          ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
                          : null,
                      );
                      onLightboxOpenChange(true);
                    }}
                    className="group relative w-full cursor-zoom-in overflow-hidden rounded-[8px] border border-[#1C1917]/12 bg-[#FAF8F5] p-2.5 text-left shadow-[0_6px_22px_rgba(28,25,23,0.06)] transition-all duration-200 hover:border-[#1C1917]/26 hover:shadow-[0_12px_30px_rgba(28,25,23,0.09)] focus:outline-none"
                    aria-label={`Open full-screen inspection for ${activePlate.title}`}
                  >
                    <div
                      ref={previewFrameRef}
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#EDE9E1]/45"
                    >
                      <ExhibitImage
                        key={activePlate.image}
                        src={activePlate.image}
                        alt={activePlate.imageAlt}
                        title={activePlate.title}
                        caption={activePlate.type}
                        subtitle={study.client}
                        badge={study.accession}
                        variant="artifact"
                        fit="contain"
                        loading="eager"
                        smoothTransition
                        inspectable={false}
                      />

                      <span
                        aria-hidden="true"
                        className="museum-glass font-mono-index absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#1C1917]/14 px-3 py-1 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase shadow-[0_4px_12px_rgba(28,25,23,0.08)] transition-colors group-hover:border-[#1C1917]/32 group-hover:bg-[#FAF8F5]"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Expand</span>
                      </span>
                    </div>
                  </button>

                  {/* Carousel Controls + Monospace Counter + Active Caption */}
                  <div className="rounded-[8px] border border-[#1C1917]/12 bg-[#FAF8F5] px-4 py-3 shadow-[0_2px_10px_rgba(28,25,23,0.03)] sm:px-5 sm:py-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="font-mono-index truncate text-[10px] tracking-[0.14em] text-[#7C4A42] uppercase">
                          {activePlate.type}
                        </p>
                        <p className="font-serif truncate text-[1.1rem] leading-snug font-medium text-[#1C1917] sm:text-[1.25rem]">
                          {activePlate.title}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => stepSlide(-1)}
                          disabled={plates.length <= 1}
                          aria-label="Previous image"
                          className="font-mono-index inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-1 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-3 text-[10px] tracking-[0.1em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 hover:bg-[#EDE9E1]/60 disabled:cursor-not-allowed disabled:opacity-35 sm:h-8 sm:min-w-0"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">Prev</span>
                        </button>

                        <span className="font-mono-index min-w-[54px] text-center text-[10.5px] tabular-nums text-[#57534E]">
                          {pad2(safeSlideIdx + 1)} / {pad2(plates.length)}
                        </span>

                        <button
                          type="button"
                          onClick={() => stepSlide(1)}
                          disabled={plates.length <= 1}
                          aria-label="Next image"
                          className="font-mono-index inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-1 rounded-full border border-[#1C1917] bg-[#1C1917] px-3 text-[10px] tracking-[0.1em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 disabled:cursor-not-allowed disabled:opacity-35 sm:h-8 sm:min-w-0"
                        >
                          <span className="hidden sm:inline">Next</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-[#57534E]">
                      {activePlate.caption}
                    </p>
                  </div>

                  {/* Compact Horizontal Thumbnail Strip */}
                  {plates.length > 1 && (
                    <div
                      className="page-scroll flex items-center gap-2.5 overflow-x-auto pb-0.5"
                      role="tablist"
                      aria-label={`Select proof image for ${study.client}`}
                    >
                      {plates.map((plate, pIdx) => {
                        const selected = pIdx === safeSlideIdx;
                        return (
                          <button
                            key={plate.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setSlideIdx(pIdx)}
                            title={plate.title}
                            className={`w-28 shrink-0 cursor-pointer overflow-hidden rounded-[6px] border bg-[#FAF8F5] p-1 text-left transition-all duration-200 sm:w-32 ${
                              selected
                                ? 'border-[#1C1917]/55 opacity-100 shadow-[0_4px_12px_rgba(28,25,23,0.08)]'
                                : 'border-[#1C1917]/12 opacity-65 hover:border-[#1C1917]/30 hover:opacity-100'
                            }`}
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-[#EDE9E1]/50">
                              <img
                                src={plate.image}
                                alt={plate.imageAlt}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-contain"
                              />
                            </div>
                            <span className="font-mono-index mt-1 block truncate text-[9px] tracking-[0.08em] text-[#57534E] uppercase">
                              {pad2(pIdx + 1)} · {plate.type.split('&')[0].trim()}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                /* Quiet Dark Charcoal Monograph Plate for Text-Only Case Studies */
                <div className="mx-auto flex w-full max-w-[640px] flex-col justify-between rounded-[10px] border border-[#1C1917]/15 bg-[#1C1917] p-7 text-[#FAF8F5] shadow-[0_14px_36px_rgba(28,25,23,0.14)] sm:p-9">
                  <div className="flex items-center justify-between border-b border-[#FAF8F5]/14 pb-3.5 font-mono-index text-[10px] tracking-[0.14em] uppercase">
                    <span className="text-[#E8D6D1]">Systems &amp; Workflow Dossier</span>
                    <span className="tabular-nums text-[#FAF8F5]/65">{study.accession}</span>
                  </div>

                  <div className="my-6 space-y-3">
                    {study.workflows.map((wf, wIdx) => (
                      <div
                        key={wf}
                        className="flex items-start gap-3 rounded-[6px] border border-[#FAF8F5]/12 bg-[#FAF8F5]/[0.04] px-4 py-3"
                      >
                        <span className="font-mono-index text-[10.5px] tabular-nums text-[#E8D6D1]">
                          0{wIdx + 1}
                        </span>
                        <span className="text-sm font-normal text-[#FAF8F5]">{wf}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#FAF8F5]/14 pt-3.5 font-mono-index text-[10.5px] tracking-[0.08em] text-[#FAF8F5]/70">
                    Stack: {study.tools.join(' · ')}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Project-to-Project Navigation Bar */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#1C1917]/10 bg-[#EDE9E1]/60 px-3.5 py-2.5 sm:px-7 sm:py-3">
            <button
              type="button"
              onClick={() => onStepProject(-1)}
              disabled={total <= 1}
              className="font-mono-index inline-flex min-h-[44px] max-w-[44%] cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-3.5 py-1.5 text-[10px] tracking-[0.1em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 disabled:opacity-35 sm:min-h-[36px] sm:max-w-[42%] sm:gap-2 sm:px-4"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                Prev<span className="hidden sm:inline"> Project</span>
                {prevStudyTitle ? (
                  <span className="hidden text-[#78716C] md:inline"> · {prevStudyTitle}</span>
                ) : null}
              </span>
            </button>

            <span className="font-mono-index text-[10px] tracking-[0.14em] tabular-nums text-[#78716C] uppercase">
              <span className="hidden sm:inline">Project </span>
              {pad2(index + 1)} / {pad2(total)}
            </span>

            <button
              type="button"
              onClick={() => onStepProject(1)}
              disabled={total <= 1}
              className="font-mono-index inline-flex min-h-[44px] max-w-[44%] cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917] bg-[#1C1917] px-3.5 py-1.5 text-[10px] tracking-[0.1em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 disabled:opacity-35 sm:min-h-[36px] sm:max-w-[42%] sm:gap-2 sm:px-4"
            >
              <span className="truncate">
                Next<span className="hidden sm:inline"> Project</span>
                {nextStudyTitle ? (
                  <span className="hidden opacity-70 md:inline"> · {nextStudyTitle}</span>
                ) : null}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Distraction-Free Inspection Overlay */}
      {lightboxOpen && activePlate && (
        <ArtifactLightbox
          plates={plates}
          activeIndex={safeSlideIdx}
          study={study}
          sourceRect={lightboxOriginRect}
          onSelectIndex={setSlideIdx}
          onStep={stepSlide}
          onClose={() => onLightboxOpenChange(false)}
        />
      )}
    </>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalBody, document.body);
}

interface ArtifactLightboxProps {
  plates: WorkArtifactItem[];
  activeIndex: number;
  study: WorkCaseStudy;
  sourceRect?: ArtworkSourceRect | null;
  onSelectIndex: (index: number) => void;
  onStep: (delta: -1 | 1) => void;
  onClose: () => void;
}

export function ArtifactLightbox({
  plates,
  activeIndex,
  sourceRect,
  onSelectIndex,
  onClose,
}: ArtifactLightboxProps) {
  const inspectItems = useMemo(
    () =>
      plates
        .filter((p): p is WorkArtifactItem & { image: string } => Boolean(p.image))
        .map((p) => ({
          src: p.image,
          alt: p.imageAlt,
        })),
    [plates],
  );

  if (inspectItems.length === 0) return null;

  return (
    <ArtworkInspectSurface
      items={inspectItems}
      activeIndex={activeIndex}
      sourceRect={sourceRect}
      onChangeIndex={inspectItems.length > 1 ? onSelectIndex : undefined}
      onClose={onClose}
    />
  );
}
