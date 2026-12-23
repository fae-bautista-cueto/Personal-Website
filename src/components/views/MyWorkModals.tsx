import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Layers,
  Sparkles,
  Wrench,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  WORK_LENSES,
  type WorkArtifactItem,
  type WorkCaseStudy,
  type WorkViewLens,
} from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';

interface CaseStudyFullPageStageProps {
  study: WorkCaseStudy;
  index: number;
  total: number;
  onStep: (delta: -1 | 1) => void;
  onInspectArtifact: (artifact: WorkArtifactItem) => void;
  onBackToContactSheet: () => void;
}

type ReaderLens = 'All' | WorkViewLens;

export function CaseStudyFullPageStage({
  study,
  index,
  total,
  onStep,
  onInspectArtifact,
  onBackToContactSheet,
}: CaseStudyFullPageStageProps) {
  const [readerLens, setReaderLens] = useState<ReaderLens>('All');
  const visualArtifacts = study.artifactsGallery.filter((a) => Boolean(a.image));
  const hasVisualProof = visualArtifacts.length > 0;
  const availableLenses = hasVisualProof
    ? WORK_LENSES
    : WORK_LENSES.filter((lens) => lens.id !== 'Proof');

  const showSystems = readerLens === 'All' || readerLens === 'Systems';
  const showImpact = readerLens === 'All' || readerLens === 'Impact';
  const showProof = hasVisualProof && (readerLens === 'All' || readerLens === 'Proof');

  return (
    <article
      key={study.id}
      aria-label={`Full-Page Case Study — ${study.client}`}
      className="animate-card-settle space-y-8"
    >
      {/* Sticky Sharp Printed Sub-Bar */}
      <div className="sticky top-[62px] z-30 flex flex-wrap items-center justify-between gap-3 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-3 py-2 shadow-[4px_4px_0_#111111] sm:top-[68px] sm:px-4">
        <button
          type="button"
          onClick={onBackToContactSheet}
          className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#111111] bg-[#FFFFFF] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Case Studies</span>
        </button>

        <div className="hidden items-center gap-2 font-mono-index text-[11px] text-[#42403C] uppercase md:flex">
          <span className="font-bold tabular-nums text-[#2D3A8C]">
            0{index + 1} / 0{total}
          </span>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#111111]">{study.client}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStep(-1)}
            disabled={total <= 1}
            aria-label="Previous case study"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-[#111111] bg-[#FFFFFF] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            disabled={total <= 1}
            aria-label="Next case study"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-[#111111] bg-[#111111] text-[#FFFFFF] transition-colors hover:bg-[#2D3A8C] hover:border-[#2D3A8C] disabled:opacity-40"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Hero Editorial Dossier Plate */}
      <section className="overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[6px_6px_0_#111111] sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#111111]/20 pb-3 font-mono-index text-[10.5px] uppercase">
          <span className="font-bold tabular-nums text-[#2D3A8C]">
            {study.accession} · {study.year}
          </span>
          <span aria-hidden="true" className="text-[#111111]/30">
            /
          </span>
          <span className="font-bold text-[#111111]">{study.client}</span>
          <span aria-hidden="true" className="text-[#111111]/30">
            /
          </span>
          <span className="text-[#42403C]">{study.tags.join(' · ')}</span>
        </div>

        <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[0.96] tracking-[-0.04em] text-[#111111] sm:text-5xl lg:text-[4rem]">
          {study.title}
        </h1>
        <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[#42403C]">
          <strong className="font-semibold text-[#111111]">{study.role}</strong> — {study.scope}
        </p>

        {study.image && (
          <div className="riso-halftone-cobalt mt-8 rounded-[2px] border-[1.5px] border-[#111111] p-3 sm:p-4">
            <div className="overflow-hidden rounded-[2px] border border-[#111111] bg-[#FFFFFF] p-2">
              <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-[#FFFFFF]">
                <ExhibitImage
                  src={study.image}
                  alt={study.imageAlt}
                  title={study.title}
                  caption={study.client}
                  subtitle={study.role}
                  badge={study.accession}
                  variant="artifact"
                  fit="contain"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Breakdown Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter case study breakdown"
        >
          <button
            type="button"
            role="tab"
            aria-selected={readerLens === 'All'}
            onClick={() => setReaderLens('All')}
            className={`font-mono-index cursor-pointer rounded-[2px] border-[1.5px] border-[#111111] px-3 py-1.5 text-[10.5px] font-medium uppercase transition-all ${
              readerLens === 'All'
                ? 'bg-[#111111] text-[#FFFFFF]'
                : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F6F4EF]'
            }`}
          >
            Full Dossier
          </button>
          {availableLenses.map((lens) => {
            const active = readerLens === lens.id;
            return (
              <button
                key={lens.id}
                type="button"
                role="tab"
                aria-selected={active}
                title={lens.hint}
                onClick={() => setReaderLens(lens.id)}
                className={`font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] px-3 py-1.5 text-[10.5px] font-medium uppercase transition-all ${
                  active
                    ? 'bg-[#2D3A8C] text-[#FFFFFF] border-[#2D3A8C]'
                    : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F6F4EF]'
                }`}
              >
                {lens.id === 'Proof' && <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                {lens.id === 'Systems' && <Layers className="h-3.5 w-3.5" aria-hidden="true" />}
                {lens.id === 'Impact' && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{lens.label}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono-index text-[10px] tracking-[0.1em] text-[#42403C] uppercase">
          {readerLens === 'All'
            ? hasVisualProof
              ? 'Context · Systems · Impact · Proof'
              : 'Context · Systems · Impact'
            : WORK_LENSES.find((l) => l.id === readerLens)?.hint}
        </span>
      </div>

      {/* Context + System & Execution */}
      {showSystems && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-7 shadow-[4px_4px_0_#111111] sm:p-9">
            <p className="museum-caption text-[#2D3A8C]">01 · Context &amp; Tension</p>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.8] text-[#111111]/90">
              {study.context}
            </p>
          </section>

          <section className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] p-7 shadow-[4px_4px_0_#111111] sm:p-9">
            <p className="museum-caption text-[#C81D25]">02 · System &amp; Execution</p>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.8] text-[#111111]/90">
              {study.systemExecution}
            </p>
          </section>
        </div>
      )}

      {/* Workflows + High-Contrast Impact Block */}
      {(showSystems || showImpact) && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {showSystems && (
            <section
              className={`rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-7 shadow-[4px_4px_0_#111111] sm:p-9 ${
                showImpact ? 'lg:col-span-6' : 'lg:col-span-12'
              }`}
            >
              <div className="flex items-center gap-2 text-[#2D3A8C]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span className="museum-caption">Core Workflows &amp; SOPs</span>
              </div>
              <ul className="mt-5 divide-y divide-[#111111]/15 border-y border-[#111111]">
                {study.workflows.map((wf, idx) => (
                  <li
                    key={wf}
                    className="flex items-center gap-3.5 py-3 text-sm font-medium text-[#111111]"
                  >
                    <span className="font-mono-index text-[11px] font-bold tabular-nums text-[#2D3A8C]">
                      0{idx + 1}
                    </span>
                    <span>{wf}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono-index text-[11px] text-[#42403C]">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#111111] uppercase">
                  <Wrench className="h-3.5 w-3.5 text-[#2D3A8C]" aria-hidden="true" />
                  <span>Stack:</span>
                </span>
                <span>{study.tools.join(' · ')}</span>
              </div>
            </section>
          )}

          {showImpact && (
            <section
              className={`flex flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] p-7 text-[#F6F4EF] shadow-[5px_5px_0_#C81D25] sm:p-9 ${
                showSystems ? 'lg:col-span-6' : 'lg:col-span-12'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-[#E02B7A]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span className="museum-caption">03 · Measured Impact</span>
                </div>
                <p className="mt-4 font-serif text-3xl leading-[1.08] tracking-[-0.025em] text-[#FFFFFF]">
                  {study.impactSummary}
                </p>
                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#F6F4EF]/88">
                  {study.impactHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E02B7A]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </div>
      )}

      {/* Proof Plates Gallery */}
      {showProof && (
        <section className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#111111] sm:p-9">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#111111] pb-3.5">
            <div>
              <p className="museum-caption text-[#2D3A8C]">04 · Proof &amp; Artifacts</p>
              <h2 className="mt-1 font-serif text-3xl tracking-[-0.03em] text-[#111111]">
                Print &amp; Proof Plates
              </h2>
            </div>
            <span className="font-mono-index text-[10.5px] tracking-[0.06em] text-[#42403C] uppercase">
              Click any plate to zoom ↗
            </span>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              visualArtifacts.length > 1 ? 'md:grid-cols-2' : ''
            }`}
          >
            {visualArtifacts.map((artifact) => (
              <button
                key={artifact.id}
                type="button"
                onClick={() => onInspectArtifact(artifact)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] p-3 text-left shadow-[3px_3px_0_#111111] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2D3A8C]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#111111] bg-[#FFFFFF] p-1">
                  <ExhibitImage
                    src={artifact.image}
                    alt={artifact.imageAlt}
                    title={artifact.title}
                    caption={artifact.type}
                    subtitle={study.client}
                    badge={study.accession}
                    variant="artifact"
                    fit="contain"
                    className="transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#111111] bg-[#111111] text-[#FFFFFF] transition-colors group-hover:bg-[#2D3A8C]"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
                <div className="px-1 pt-4 pb-1">
                  <p className="font-mono-index text-[10px] font-bold tracking-[0.1em] text-[#2D3A8C] uppercase">
                    {artifact.type}
                  </p>
                  <p className="mt-1 font-serif text-2xl tracking-[-0.02em] text-[#111111]">
                    {artifact.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#42403C]">
                    {artifact.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Stepping Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-6 py-4 shadow-[4px_4px_0_#111111] sm:px-8">
        <button
          type="button"
          onClick={onBackToContactSheet}
          className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#111111] bg-[#FFFFFF] px-4 py-2 text-[11px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Case Studies</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onStep(-1)}
            disabled={total <= 1}
            className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#111111] bg-[#FFFFFF] px-4 py-2 text-[11px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            disabled={total <= 1}
            className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#111111] bg-[#111111] px-4 py-2 text-[11px] font-medium text-[#FFFFFF] uppercase transition-colors hover:bg-[#2D3A8C] hover:border-[#2D3A8C] disabled:opacity-40"
          >
            <span>Next Study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

interface ArtifactLightboxProps {
  artifact: WorkArtifactItem;
  study: WorkCaseStudy;
  onClose: () => void;
}

export function ArtifactLightbox({ artifact, study, onClose }: ArtifactLightboxProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect artifact — ${artifact.title}`}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#111111]/75 p-4 pt-20 sm:p-8 sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-rise flex max-h-[calc(100dvh-7rem)] w-full max-w-[1060px] flex-col overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[8px_8px_0_#2D3A8C]"
      >
        <div className="flex items-center justify-between gap-4 border-b-[1.5px] border-[#111111] bg-[#F6F4EF] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 font-mono-index text-[10.5px] uppercase">
            <span className="font-bold text-[#2D3A8C]">{artifact.type}</span>
            <span className="text-[#42403C]">
              · {study.client} · {study.accession}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close artifact lightbox"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-[#111111] bg-[#FFFFFF] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="page-scroll flex-1 overflow-y-auto p-5 sm:p-8">
          <div className="aspect-[16/9] w-full overflow-hidden border-[1.5px] border-[#111111] bg-[#FFFFFF] p-2">
            <ExhibitImage
              src={artifact.image}
              alt={artifact.imageAlt}
              title={artifact.title}
              caption={artifact.type}
              subtitle={study.client}
              badge={study.year}
              variant="artifact"
              fit="contain"
            />
          </div>
          <div className="mt-5">
            <h3 className="font-serif text-3xl tracking-[-0.03em] text-[#111111]">
              {artifact.title}
            </h3>
            <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#42403C]">
              {artifact.caption}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CompareSheetModalProps {
  studies: WorkCaseStudy[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onOpenStudyStage: (id: string) => void;
  onClose: () => void;
}

export function CompareSheetModal({
  studies,
  onRemove,
  onClearAll,
  onOpenStudyStage,
  onClose,
}: CompareSheetModalProps) {
  const colClass =
    studies.length >= 3
      ? 'grid-cols-1 md:grid-cols-3'
      : studies.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 max-w-xl mx-auto';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Side-by-side Engagement Comparison"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/75 p-3 pt-20 sm:p-6 sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-rise flex max-h-[calc(100dvh-7rem)] w-full max-w-[1260px] flex-col overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] shadow-[8px_8px_0_#111111]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-[#111111] bg-[#FFFFFF] px-6 py-4 sm:px-8">
          <div>
            <span className="museum-caption text-[#2D3A8C]">Side-by-Side Comparison Sheet</span>
            <h2 className="mt-0.5 font-serif text-2xl tracking-[-0.025em] text-[#111111]">
              Comparing {studies.length} {studies.length === 1 ? 'Engagement' : 'Engagements'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClearAll}
              className="font-mono-index cursor-pointer rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-3.5 py-1.5 text-[10.5px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
            >
              Clear All
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison sheet"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-[#111111] bg-[#F6F4EF] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="page-scroll flex-1 overflow-y-auto p-5 sm:p-7">
          <div className={`grid gap-5 ${colClass}`}>
            {studies.map((study) => (
              <article
                key={study.id}
                className="flex flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-5 shadow-[4px_4px_0_#111111] sm:p-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2 font-mono-index text-[10px] uppercase">
                    <span className="font-bold tabular-nums text-[#2D3A8C]">
                      {study.accession} · {study.year}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(study.id)}
                      className="cursor-pointer text-[#42403C] transition-colors hover:text-[#C81D25]"
                    >
                      Remove
                    </button>
                  </div>

                  {study.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden border border-[#111111] bg-[#FFFFFF] p-1">
                      <ExhibitImage
                        src={study.image}
                        alt={study.imageAlt}
                        title={study.client}
                        caption={study.accession}
                        subtitle={study.role}
                        variant="artifact"
                        fit="contain"
                      />
                    </div>
                  )}

                  <div>
                    <h3 className="font-serif text-2xl leading-snug tracking-[-0.02em] text-[#111111]">
                      {study.client}
                    </h3>
                    <p className="mt-1 font-mono-index text-[11px] font-medium text-[#2D3A8C] uppercase">
                      {study.role}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#42403C]">{study.scope}</p>
                  </div>

                  <div className="border-t border-[#111111]/20 pt-4">
                    <p className="museum-caption text-[#2D3A8C]">Key Workflows</p>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#111111]">
                      {study.workflows.map((wf) => (
                        <li
                          key={wf}
                          className="border border-[#111111]/20 bg-[#F6F4EF] px-3 py-2"
                        >
                          {wf}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#111111]/20 pt-4">
                    <p className="museum-caption text-[#C81D25]">Outcomes</p>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#111111]">
                      {study.impactHighlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <span aria-hidden="true" className="font-mono-index text-[#C81D25]">
                            —
                          </span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#111111]/20 pt-4">
                    <p className="museum-caption text-[#111111]">Tools</p>
                    <p className="mt-2 font-mono-index text-[10.5px] leading-relaxed text-[#42403C]">
                      {study.tools.join(' · ')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenStudyStage(study.id);
                  }}
                  className="font-mono-index mt-6 w-full cursor-pointer rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#2D3A8C] hover:border-[#2D3A8C]"
                >
                  Open Case Study ↗
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
