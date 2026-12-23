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

  // Reset slide and collapsed notes cleanly whenever the visitor steps to another project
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

  // Lock document body scrolling while the modal (or its lightbox) is open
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

  // Layered keyboard controls: Lightbox consumes Esc & arrows first, then Modal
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
        className="fixed inset-0 z-[60] flex items-center justify-center bg-[#111111]/75 p-2.5 pt-[74px] sm:p-5 sm:pt-[78px]"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="animate-modal-rise flex h-full max-h-[calc(100dvh-5.5rem)] w-full max-w-[1220px] flex-col overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[8px_8px_0_#111111]"
        >
          {/* Compact Top Masthead Strip */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-b-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-2.5 sm:px-6">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono-index text-[10.5px] uppercase">
              <span className="font-bold tabular-nums text-[#2D3A8C]">
                {pad2(index + 1)} / {pad2(total)}
              </span>
              <span aria-hidden="true" className="text-[#111111]/30">
                /
              </span>
              <span className="truncate font-bold text-[#111111]">{study.client}</span>
              <span className="hidden text-[#42403C] sm:inline">
                · {study.accession} · {study.year}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="font-mono-index inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#111111] bg-[#FFFFFF] px-2.5 py-1 text-[10px] font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Two-Column Desktop Single-Screen Spread (Stacks cleanly on mobile) */}
          <div className="page-scroll grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
            {/* LEFT COLUMN: Scannable Editorial Brief + Optional Full Notes Toggle */}
            <div className="page-scroll flex flex-col justify-between border-b-[1.5px] border-[#111111] bg-[#FFFFFF] p-5 sm:p-7 lg:col-span-5 lg:h-full lg:overflow-y-auto lg:border-r-[1.5px] lg:border-b-0">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-index inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.12em] text-[#C81D25] uppercase">
                    <span className="tabular-nums">PROJECT {pad2(index + 1)}</span>
                    <span aria-hidden="true" className="text-[#111111]/30">
                      ·
                    </span>
                    <span className="text-[#42403C]">{study.year}</span>
                  </span>
                </div>

                <h2 className="mt-2.5 font-serif text-3xl leading-[0.98] tracking-[-0.035em] text-[#111111] sm:text-[2.25rem]">
                  {study.title}
                </h2>

                <p className="mt-2 font-mono-index text-[11px] font-semibold tracking-[0.04em] text-[#2D3A8C] uppercase">
                  {study.role}
                </p>

                {/* Concise 1–2 sentence overview */}
                <p className="mt-3.5 text-[13.5px] leading-[1.68] text-[#111111]/90">
                  {study.impactSummary}
                </p>

                {/* Short bulleted deliverables & outcomes */}
                <div className="mt-4 border-t border-[#111111]/15 pt-3.5">
                  <p className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#42403C] uppercase">
                    Key Deliverables &amp; Outcomes
                  </p>
                  <ul className="mt-2.5 space-y-2 text-[13px] leading-[1.55] text-[#111111]/90">
                    {study.impactHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2D3A8C]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expandable Full Case Study Notes (preserves 100% of copy without initial wall of text) */}
                <div className="mt-4 border-t border-[#111111]/15 pt-3.5">
                  <button
                    type="button"
                    onClick={() => setShowFullNotes((prev) => !prev)}
                    aria-expanded={showFullNotes}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
                  >
                    <span>{showFullNotes ? 'Hide full notes −' : 'Read full notes +'}</span>
                    {showFullNotes ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  {showFullNotes && (
                    <div className="mt-4 space-y-4 border-l-2 border-[#C81D25] pl-3.5 text-[13px] leading-[1.68] text-[#42403C]">
                      <div>
                        <p className="font-mono-index text-[10px] font-bold tracking-[0.1em] text-[#111111] uppercase">
                          Engagement Scope
                        </p>
                        <p className="mt-1">{study.scope}</p>
                      </div>

                      <div>
                        <p className="font-mono-index text-[10px] font-bold tracking-[0.1em] text-[#2D3A8C] uppercase">
                          01 · Context &amp; Tension
                        </p>
                        <p className="mt-1">{study.context}</p>
                      </div>

                      <div>
                        <p className="font-mono-index text-[10px] font-bold tracking-[0.1em] text-[#C81D25] uppercase">
                          02 · System &amp; Execution
                        </p>
                        <p className="mt-1">{study.systemExecution}</p>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5 font-mono-index text-[10px] font-bold tracking-[0.1em] text-[#111111] uppercase">
                          <Layers className="h-3 w-3 text-[#2D3A8C]" aria-hidden="true" />
                          <span>Core Workflows &amp; SOPs</span>
                        </div>
                        <ul className="mt-1.5 space-y-1 text-[12.5px] text-[#111111]">
                          {study.workflows.map((wf, wIdx) => (
                            <li key={wf} className="flex items-start gap-2">
                              <span className="font-mono-index text-[10px] font-bold tabular-nums text-[#2D3A8C]">
                                0{wIdx + 1}
                              </span>
                              <span>{wf}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="flex items-center gap-1.5 font-mono-index text-[10px] font-bold tracking-[0.1em] text-[#111111] uppercase">
                          <Wrench className="h-3 w-3 text-[#2D3A8C]" aria-hidden="true" />
                          <span>Tools &amp; Stack</span>
                        </div>
                        <p className="font-mono-index mt-1 text-[11px] leading-relaxed text-[#42403C]">
                          {study.tools.join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Quiet Tags + Live Link CTA pinned at bottom of left column */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#111111]/15 pt-4">
                <span className="font-mono-index text-[10px] tracking-[0.06em] text-[#42403C] uppercase">
                  {study.tags.join(' · ')}
                </span>

                <a
                  href={ABOUT_ME_DATA.calendlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-3.5 py-2 text-[10.5px] font-medium tracking-[0.06em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#2D3A8C] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#2D3A8C]"
                >
                  <span>Book a 30-min Call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: Single Primary Image Viewer + Carousel Controls + Thumbnail Strip */}
            <div className="page-scroll riso-halftone-cobalt flex flex-col justify-center bg-[#F6F4EF] p-4 sm:p-6 lg:col-span-7 lg:h-full lg:overflow-y-auto">
              {activePlate ? (
                <div className="mx-auto flex w-full max-w-[680px] flex-col gap-3">
                  {/* Primary Single Image Frame (object-contain on subtle paper ground) */}
                  <button
                    type="button"
                    onClick={() => onLightboxOpenChange(true)}
                    className="group relative w-full cursor-zoom-in overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] p-2 text-left shadow-[5px_5px_0_#111111] transition-shadow hover:shadow-[6px_6px_0_#2D3A8C] focus:outline-none"
                    aria-label={`Open full-screen lightbox for ${activePlate.title}`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#111111]/20 bg-[#F6F4EF]">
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
                        className="font-mono-index absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-[2px] border border-[#111111] bg-[#111111]/90 px-2.5 py-1 text-[10px] font-medium tracking-[0.06em] text-[#FFFFFF] uppercase transition-colors group-hover:bg-[#2D3A8C]"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Expand</span>
                      </span>
                    </div>
                  </button>

                  {/* Carousel Controls + Monospace Counter + Active Caption */}
                  <div className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-2.5 shadow-[3px_3px_0_#111111]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="font-mono-index truncate text-[10px] font-bold tracking-[0.1em] text-[#2D3A8C] uppercase">
                          {activePlate.type}
                        </p>
                        <p className="truncate font-serif text-lg leading-tight text-[#111111]">
                          {activePlate.title}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => stepSlide(-1)}
                          disabled={plates.length <= 1}
                          aria-label="Previous image"
                          className="font-mono-index inline-flex h-8 cursor-pointer items-center gap-1 rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-2.5 text-[10px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">Prev</span>
                        </button>

                        <span className="font-mono-index min-w-[54px] text-center text-[11px] font-bold tabular-nums text-[#111111]">
                          {pad2(safeSlideIdx + 1)} / {pad2(plates.length)}
                        </span>

                        <button
                          type="button"
                          onClick={() => stepSlide(1)}
                          disabled={plates.length <= 1}
                          aria-label="Next image"
                          className="font-mono-index inline-flex h-8 cursor-pointer items-center gap-1 rounded-[2px] border border-[#111111] bg-[#111111] px-2.5 text-[10px] font-medium text-[#FFFFFF] uppercase transition-colors hover:bg-[#2D3A8C] hover:border-[#2D3A8C] disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <span className="hidden sm:inline">Next</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-[#42403C]">
                      {activePlate.caption}
                    </p>
                  </div>

                  {/* Compact Horizontal Thumbnail Strip */}
                  {plates.length > 1 && (
                    <div
                      className="page-scroll flex items-center gap-2 overflow-x-auto pb-0.5"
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
                            className={`w-28 shrink-0 cursor-pointer overflow-hidden rounded-[2px] border-[1.5px] bg-[#FFFFFF] p-1 text-left transition-all sm:w-32 ${
                              selected
                                ? 'border-[#111111] opacity-100 shadow-[3px_3px_0_#2D3A8C]'
                                : 'border-[#111111]/40 opacity-70 hover:border-[#111111] hover:opacity-100'
                            }`}
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F6F4EF]">
                              <img
                                src={plate.image}
                                alt={plate.imageAlt}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-contain"
                              />
                            </div>
                            <span className="font-mono-index mt-1 block truncate text-[9px] font-bold tracking-[0.06em] text-[#111111] uppercase">
                              {pad2(pIdx + 1)} · {plate.type.split('&')[0].trim()}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                /* Editorial Poster Plate for Text-Only Case Studies */
                <div className="mx-auto flex w-full max-w-[640px] flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] p-6 text-[#F6F4EF] shadow-[5px_5px_0_#C81D25] sm:p-8">
                  <div className="flex items-center justify-between border-b border-[#F6F4EF]/20 pb-3 font-mono-index text-[10px] tracking-[0.12em] uppercase">
                    <span className="font-bold text-[#E02B7A]">SYSTEMS &amp; WORKFLOW DOSSIER</span>
                    <span className="tabular-nums text-[#F6F4EF]/70">{study.accession}</span>
                  </div>

                  <div className="my-6 space-y-3">
                    {study.workflows.map((wf, wIdx) => (
                      <div
                        key={wf}
                        className="flex items-start gap-3 border border-[#F6F4EF]/20 bg-[#FFFFFF]/5 px-4 py-3"
                      >
                        <span className="font-mono-index text-[11px] font-bold tabular-nums text-[#E02B7A]">
                          0{wIdx + 1}
                        </span>
                        <span className="text-sm font-medium text-[#FFFFFF]">{wf}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#F6F4EF]/20 pt-3 font-mono-index text-[10.5px] text-[#F6F4EF]/75">
                    STACK: {study.tools.join(' · ')}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Project-to-Project Navigation Bar (Zero close-and-hunt friction) */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-t-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-2.5 sm:px-6">
            <button
              type="button"
              onClick={() => onStepProject(-1)}
              disabled={total <= 1}
              className="font-mono-index inline-flex max-w-[42%] cursor-pointer items-center gap-2 rounded-[2px] border border-[#111111] bg-[#FFFFFF] px-3 py-1.5 text-[10.5px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                Prev Project
                {prevStudyTitle ? (
                  <span className="hidden opacity-65 md:inline"> · {prevStudyTitle}</span>
                ) : null}
              </span>
            </button>

            <span className="font-mono-index hidden text-[10px] font-bold tracking-[0.12em] tabular-nums text-[#42403C] uppercase sm:inline">
              PROJECT {pad2(index + 1)} / {pad2(total)}
            </span>

            <button
              type="button"
              onClick={() => onStepProject(1)}
              disabled={total <= 1}
              className="font-mono-index inline-flex max-w-[42%] cursor-pointer items-center gap-2 rounded-[2px] border border-[#111111] bg-[#111111] px-3 py-1.5 text-[10.5px] font-medium text-[#FFFFFF] uppercase transition-colors hover:bg-[#2D3A8C] hover:border-[#2D3A8C] disabled:opacity-40"
            >
              <span className="truncate">
                Next Project
                {nextStudyTitle ? (
                  <span className="hidden opacity-75 md:inline"> · {nextStudyTitle}</span>
                ) : null}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Lightbox Overlay (Esc closes Lightbox first; ←/→ cycle images) */}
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
      className="fixed inset-0 z-[80] flex flex-col bg-[#111111]/92 p-3 sm:p-6"
    >
      {/* Lightbox Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-[1360px] shrink-0 items-center justify-between gap-3 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-2.5"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono-index text-[10.5px] uppercase">
          <span className="font-bold tabular-nums text-[#2D3A8C]">
            {pad2(activeIndex + 1)} / {pad2(plates.length)}
          </span>
          <span aria-hidden="true" className="text-[#111111]/30">
            ·
          </span>
          <span className="truncate font-bold text-[#111111]">{activePlate.title}</span>
          <span className="hidden text-[#42403C] md:inline">· {study.client}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen lightbox"
          className="font-mono-index inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#111111] bg-[#FFFFFF] px-2.5 py-1 text-[10px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
        >
          <span>Esc</span>
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Full-Screen Image Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto my-3 flex min-h-0 w-full max-w-[1360px] flex-1 items-center justify-center rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] p-3 sm:p-5"
      >
        {plates.length > 1 && (
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous image"
            className="absolute left-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] text-[#111111] shadow-[3px_3px_0_#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] sm:left-5"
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
            className="absolute right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] text-[#FFFFFF] shadow-[3px_3px_0_#2D3A8C] transition-colors hover:bg-[#2D3A8C] sm:right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Lightbox Bottom Caption & Quick Jump Strip */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-[1360px] shrink-0 flex-wrap items-center justify-between gap-3 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-4 py-2.5"
      >
        <p className="max-w-3xl text-xs leading-relaxed text-[#42403C]">{activePlate.caption}</p>

        {plates.length > 1 && (
          <div className="flex items-center gap-1.5">
            {plates.map((plate, pIdx) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => onSelectIndex(pIdx)}
                aria-label={`Jump to image ${pIdx + 1}`}
                className={`font-mono-index cursor-pointer rounded-[2px] border px-2 py-1 text-[10px] font-bold tabular-nums transition-colors ${
                  pIdx === activeIndex
                    ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                    : 'border-[#111111]/40 bg-[#F6F4EF] text-[#111111] hover:border-[#111111]'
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
