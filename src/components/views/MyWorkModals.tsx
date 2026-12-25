import { useEffect, useMemo, useState } from 'react';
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

  useEffect(() => {
    setSlideIdx(0);
    setShowFullNotes(false);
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

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Case Study — ${study.client}`}
        onClick={onClose}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1C1917]/45 p-2.5 pt-[76px] backdrop-blur-[6px] sm:p-5 sm:pt-[84px]"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="animate-modal-rise museum-paper-surface flex h-full max-h-[calc(100dvh-6rem)] w-full max-w-[1220px] flex-col overflow-hidden rounded-[12px] border border-[#1C1917]/14 shadow-[0_24px_64px_rgba(28,25,23,0.16)]"
        >
          {/* Compact Top Archival Header Strip */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#1C1917]/10 bg-[#EDE9E1]/60 px-5 py-3 sm:px-7">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono-index text-[10px] tracking-[0.14em] uppercase">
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
              className="font-mono-index inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/14 bg-[#FAF8F5] px-3.5 py-1 text-[10px] tracking-[0.12em] text-[#57534E] uppercase transition-colors hover:border-[#1C1917]/32 hover:text-[#1C1917]"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Two-Column Desktop Single-Screen Spread */}
          <div className="page-scroll grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
            {/* LEFT COLUMN: Scannable Editorial Brief + Optional Full Notes Toggle */}
            <div className="page-scroll flex flex-col justify-between border-b border-[#1C1917]/10 bg-[#FAF8F5] p-6 sm:p-8 lg:col-span-5 lg:h-full lg:overflow-y-auto lg:border-r lg:border-b-0">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono-index text-[10px] tracking-[0.14em] uppercase">
                  <span className="tabular-nums text-[#7C4A42]">Project {pad2(index + 1)}</span>
                  <span aria-hidden="true" className="text-[#1C1917]/25">
                    ·
                  </span>
                  <span className="text-[#78716C]">{study.year}</span>
                </div>

                <h2 className="font-serif mt-3 text-3xl leading-[1.08] font-normal tracking-[-0.015em] text-[#1C1917] sm:text-[2.25rem]">
                  {study.title}
                </h2>

                <p className="mt-2 font-mono-index text-[10.5px] tracking-[0.1em] text-[#3F5240] uppercase">
                  {study.role}
                </p>

                <p className="mt-4 text-[14px] leading-[1.75] text-[#57534E]">
                  {study.impactSummary}
                </p>

                {/* Short bulleted deliverables & outcomes */}
                <div className="mt-5 border-t border-[#1C1917]/10 pt-4">
                  <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
                    Key Deliverables &amp; Outcomes
                  </p>
                  <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.6] text-[#57534E]">
                    {study.impactHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3F5240]"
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
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#EDE9E1]/60 px-4 py-1.5 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 hover:bg-[#EDE9E1]"
                  >
                    <span>{showFullNotes ? 'Hide full notes −' : 'Read full notes +'}</span>
                    {showFullNotes ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  {showFullNotes && (
                    <div className="mt-4 space-y-4 rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/40 p-4.5 text-[13px] leading-[1.72] text-[#57534E]">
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
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-full border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-[10px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88"
                >
                  <span>Book a 30-min Call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: Single Primary Image Viewer + Carousel Controls + Thumbnail Strip */}
            <div className="page-scroll flex flex-col justify-center bg-[#EDE9E1]/55 p-5 sm:p-7 lg:col-span-7 lg:h-full lg:overflow-y-auto">
              {activePlate ? (
                <div className="mx-auto flex w-full max-w-[680px] flex-col gap-3.5">
                  {/* Primary Single Image Frame */}
                  <button
                    type="button"
                    onClick={() => onLightboxOpenChange(true)}
                    className="group relative w-full cursor-zoom-in overflow-hidden rounded-[8px] border border-[#1C1917]/12 bg-[#FAF8F5] p-2.5 text-left shadow-[0_6px_22px_rgba(28,25,23,0.06)] transition-all duration-200 hover:border-[#1C1917]/26 hover:shadow-[0_12px_30px_rgba(28,25,23,0.09)] focus:outline-none"
                    aria-label={`Open full-screen lightbox for ${activePlate.title}`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#EDE9E1]/45">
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
                  <div className="rounded-[8px] border border-[#1C1917]/12 bg-[#FAF8F5] px-5 py-3.5 shadow-[0_2px_10px_rgba(28,25,23,0.03)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="font-mono-index truncate text-[10px] tracking-[0.14em] text-[#7C4A42] uppercase">
                          {activePlate.type}
                        </p>
                        <p className="font-serif truncate text-[1.25rem] leading-snug font-medium text-[#1C1917]">
                          {activePlate.title}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => stepSlide(-1)}
                          disabled={plates.length <= 1}
                          aria-label="Previous image"
                          className="font-mono-index inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-3 text-[10px] tracking-[0.1em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 hover:bg-[#EDE9E1]/60 disabled:cursor-not-allowed disabled:opacity-35"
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
                          className="font-mono-index inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[#1C1917] bg-[#1C1917] px-3 text-[10px] tracking-[0.1em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 disabled:cursor-not-allowed disabled:opacity-35"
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
          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#1C1917]/10 bg-[#EDE9E1]/60 px-5 py-3 sm:px-7">
            <button
              type="button"
              onClick={() => onStepProject(-1)}
              disabled={total <= 1}
              className="font-mono-index inline-flex max-w-[42%] cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-1.5 text-[10px] tracking-[0.1em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 disabled:opacity-35"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                Prev Project
                {prevStudyTitle ? (
                  <span className="hidden text-[#78716C] md:inline"> · {prevStudyTitle}</span>
                ) : null}
              </span>
            </button>

            <span className="font-mono-index hidden text-[10px] tracking-[0.14em] tabular-nums text-[#78716C] uppercase sm:inline">
              Project {pad2(index + 1)} / {pad2(total)}
            </span>

            <button
              type="button"
              onClick={() => onStepProject(1)}
              disabled={total <= 1}
              className="font-mono-index inline-flex max-w-[42%] cursor-pointer items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-4 py-1.5 text-[10px] tracking-[0.1em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 disabled:opacity-35"
            >
              <span className="truncate">
                Next Project
                {nextStudyTitle ? (
                  <span className="hidden opacity-70 md:inline"> · {nextStudyTitle}</span>
                ) : null}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Lightbox Overlay */}
      {lightboxOpen && activePlate && (
        <ArtifactLightbox
          plates={plates}
          activeIndex={safeSlideIdx}
          study={study}
          onSelectIndex={setSlideIdx}
          onStep={stepSlide}
          onClose={() => onLightboxOpenChange(false)}
        />
      )}
    </>
  );
}

interface ArtifactLightboxProps {
  plates: WorkArtifactItem[];
  activeIndex: number;
  study: WorkCaseStudy;
  onSelectIndex: (index: number) => void;
  onStep: (delta: -1 | 1) => void;
  onClose: () => void;
}

export function ArtifactLightbox({
  plates,
  activeIndex,
  study,
  onSelectIndex,
  onStep,
  onClose,
}: ArtifactLightboxProps) {
  const activePlate = plates[activeIndex];
  if (!activePlate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen image — ${activePlate.title}`}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex flex-col bg-[#1C1917]/88 p-3 backdrop-blur-sm sm:p-6"
    >
      {/* Lightbox Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-[1360px] shrink-0 items-center justify-between gap-3 rounded-[10px] border border-[#FAF8F5]/14 bg-[#FAF8F5]/95 px-5 py-2.5 shadow-[0_8px_24px_rgba(28,25,23,0.18)]"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono-index text-[10px] tracking-[0.14em] uppercase">
          <span className="tabular-nums text-[#7C4A42]">
            {pad2(activeIndex + 1)} / {pad2(plates.length)}
          </span>
          <span aria-hidden="true" className="text-[#1C1917]/25">
            ·
          </span>
          <span className="truncate font-medium text-[#1C1917]">{activePlate.title}</span>
          <span className="hidden text-[#78716C] md:inline">· {study.client}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen lightbox"
          className="font-mono-index inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#EDE9E1]/60 px-3.5 py-1 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 hover:bg-[#EDE9E1]"
        >
          <span>Esc</span>
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Full-Screen Image Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto my-3 flex min-h-0 w-full max-w-[1360px] flex-1 items-center justify-center rounded-[10px] border border-[#1C1917]/12 bg-[#FAF8F5] p-3 shadow-[0_16px_48px_rgba(28,25,23,0.22)] sm:p-5"
      >
        {plates.length > 1 && (
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous image"
            className="museum-glass absolute left-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1C1917]/16 text-[#1C1917] shadow-[0_6px_18px_rgba(28,25,23,0.08)] transition-colors hover:border-[#1C1917]/35 hover:bg-[#FAF8F5] sm:left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="h-full w-full overflow-hidden">
          <ExhibitImage
            key={activePlate.image}
            src={activePlate.image}
            alt={activePlate.imageAlt}
            title={activePlate.title}
            caption={activePlate.type}
            subtitle={study.client}
            badge={study.year}
            variant="artifact"
            fit="contain"
            loading="eager"
            smoothTransition
          />
        </div>

        {plates.length > 1 && (
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next image"
            className="absolute right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1C1917] bg-[#1C1917] text-[#FAF8F5] shadow-[0_6px_18px_rgba(28,25,23,0.14)] transition-opacity hover:opacity-88 sm:right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Lightbox Bottom Caption & Quick Jump Strip */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-[1360px] shrink-0 flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#1C1917]/12 bg-[#FAF8F5]/95 px-5 py-3"
      >
        <p className="max-w-3xl text-xs leading-relaxed text-[#57534E]">{activePlate.caption}</p>

        {plates.length > 1 && (
          <div className="flex items-center gap-1.5">
            {plates.map((plate, pIdx) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => onSelectIndex(pIdx)}
                aria-label={`Jump to image ${pIdx + 1}`}
                className={`font-mono-index cursor-pointer rounded-full border px-2.5 py-0.5 text-[10px] tabular-nums transition-colors ${
                  pIdx === activeIndex
                    ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                    : 'border-[#1C1917]/14 bg-[#FAF8F5] text-[#57534E] hover:border-[#1C1917]/32 hover:text-[#1C1917]'
                }`}
              >
                {pad2(pIdx + 1)}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
