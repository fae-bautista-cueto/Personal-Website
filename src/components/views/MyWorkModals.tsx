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
      {/* Sticky Curved Case-Study Sub-Bar */}
      <div className="sticky top-[64px] z-30 flex flex-wrap items-center justify-between gap-3 rounded-full border-2 border-white bg-[#FFFDFB]/94 px-3 py-2 shadow-[0_18px_46px_-22px_rgba(30,28,26,0.22),0_0_0_1px_rgba(30,28,26,0.06)] backdrop-blur-md sm:top-[70px] sm:px-4">
        <button
          type="button"
          onClick={onBackToContactSheet}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FAF2EE] px-4 py-2 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Case Studies</span>
        </button>

        <div className="hidden items-center gap-2 text-xs text-[#524B47] md:flex">
          <span className="font-mono-index font-bold tabular-nums text-[#9A3B20]">
            0{index + 1} / 0{total}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-[#1E1C1A]">{study.client}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStep(-1)}
            disabled={total <= 1}
            aria-label="Previous case study"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#FAF2EE] text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            disabled={total <= 1}
            aria-label="Next case study"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#1E1C1A] text-[#FFFDFB] transition-colors hover:bg-[#DF6B4A] disabled:opacity-40"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Hero Editorial Stage Card with Iridescent Halo + Crisp Un-tinted White Frame */}
      <section className="overflow-hidden rounded-[40px] border-2 border-white bg-[#FFFDFB] p-6 shadow-[0_30px_76px_-32px_rgba(30,28,26,0.18),0_0_0_1px_rgba(30,28,26,0.06)] sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-index rounded-full bg-[#FDE7DF] px-3.5 py-1 text-[11px] font-bold tabular-nums text-[#9A3B20]">
            {study.accession} // {study.year}
          </span>
          <span className="rounded-full bg-[#E5F4FD] px-3.5 py-1 text-xs font-medium text-[#1C5A85]">
            {study.client}
          </span>
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#FAF2EE] px-3 py-1 text-[11px] font-medium text-[#524B47]"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.06] text-[#1E1C1A] sm:text-5xl">
          {study.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#524B47]">
          <strong className="font-medium text-[#1E1C1A]">{study.role}</strong> — {study.scope}
        </p>

        {/* Expansive Halo + Un-tinted White Cutout Visual Frame (rendered only when a real image exists) */}
        {study.image && (
          <div className="iridescent-halo mt-8 rounded-[34px] p-3 sm:p-4">
            <div className="overflow-hidden rounded-[26px] bg-[#FFFFFF] p-2.5 shadow-[0_22px_54px_-28px_rgba(30,28,26,0.22)] ring-1 ring-[#1E1C1A]/8">
              <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-[18px] bg-[#FFFFFF]">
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

      {/* Proof / Systems / Impact Breakdown Switcher (Inside Case Study Reader) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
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
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
              readerLens === 'All'
                ? 'bg-[#1E1C1A] text-[#FFFDFB]'
                : 'bg-[#FAF2EE] text-[#524B47] hover:bg-[#F7DDD0] hover:text-[#1E1C1A]'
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
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-[#DF6B4A] text-[#FFFDFB]'
                    : 'bg-[#FAF2EE] text-[#524B47] hover:bg-[#F7DDD0] hover:text-[#1E1C1A]'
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
        <span className="font-mono-index text-[10px] tracking-wider text-[#524B47] uppercase">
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
          <section className="rounded-[34px] border-2 border-white bg-[#FFFDFB] p-7 shadow-[0_22px_56px_-30px_rgba(30,28,26,0.14)] sm:p-9">
            <p className="museum-caption text-[#1C5A85]">01 // Context &amp; Tension</p>
            <p className="mt-4 text-[15px] leading-[1.85] text-[#1E1C1A]/88">{study.context}</p>
          </section>

          <section className="rounded-[34px] border-2 border-white bg-gradient-to-br from-[#FFFDFB] to-[#FAF2EE] p-7 shadow-[0_22px_56px_-30px_rgba(30,28,26,0.14)] sm:p-9">
            <p className="museum-caption text-[#9A3B20]">02 // System &amp; Execution</p>
            <p className="mt-4 text-[15px] leading-[1.85] text-[#1E1C1A]/90">
              {study.systemExecution}
            </p>
          </section>
        </div>
      )}

      {/* Workflows + Impact */}
      {(showSystems || showImpact) && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {showSystems && (
            <section
              className={`rounded-[34px] border-2 border-white bg-[#FFFDFB] p-7 shadow-[0_22px_56px_-30px_rgba(30,28,26,0.14)] sm:p-9 ${
                showImpact ? 'lg:col-span-6' : 'lg:col-span-12'
              }`}
            >
              <div className="flex items-center gap-2 text-[#543E8E]">
                <Layers className="h-4 w-4 text-[#DF6B4A]" aria-hidden="true" />
                <span className="museum-caption">Core Workflows &amp; SOPs</span>
              </div>
              <ul className="mt-5 space-y-3">
                {study.workflows.map((wf, idx) => (
                  <li
                    key={wf}
                    className="flex items-center gap-3.5 rounded-[22px] bg-[#FAF2EE] px-4 py-3.5 text-sm font-medium text-[#1E1C1A]"
                  >
                    <span className="font-mono-index inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFFDFB] text-[10px] font-bold tabular-nums text-[#9A3B20]">
                      0{idx + 1}
                    </span>
                    <span>{wf}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#1E1C1A]/8 pt-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#524B47]">
                  <Wrench className="h-3.5 w-3.5 text-[#DF6B4A]" aria-hidden="true" />
                  <span>Stack:</span>
                </span>
                {study.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-index rounded-full bg-[#F0EAFC] px-3 py-1 text-[10px] font-bold text-[#543E8E]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </section>
          )}

          {showImpact && (
            <section
              className={`flex flex-col justify-between rounded-[34px] bg-[#1E1C1A] p-7 text-[#FFFDFB] shadow-[0_28px_64px_-28px_rgba(30,28,26,0.42)] sm:p-9 ${
                showSystems ? 'lg:col-span-6' : 'lg:col-span-12'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-[#F2B441]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span className="museum-caption">03 // Measured Impact</span>
                </div>
                <p className="mt-4 font-serif text-2xl leading-snug text-[#FFFDFB]">
                  {study.impactSummary}
                </p>
                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#FFFDFB]/88">
                  {study.impactHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F3CBB8]"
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

      {/* Large Artifact Frames Gallery (Un-tinted Crisp White Mats + Click-to-Zoom Lightbox) */}
      {showProof && (
        <section className="rounded-[38px] border-2 border-white bg-[#FFFDFB] p-6 shadow-[0_24px_60px_-30px_rgba(30,28,26,0.16)] sm:p-9">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="museum-caption text-[#9A3B20]">04 // Proof &amp; Artifacts</p>
              <h2 className="mt-1.5 font-serif text-3xl text-[#1E1C1A]">Print &amp; Proof Frames</h2>
            </div>
            <span className="font-mono-index text-[11px] text-[#524B47]">
              Click any frame to zoom ↗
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
                className="group flex cursor-pointer flex-col overflow-hidden rounded-[30px] bg-[#FAF2EE] p-3.5 text-left transition-all duration-300 hover:-translate-y-1 hover:bg-[#F7DDD0]/60 hover:shadow-[0_24px_56px_-26px_rgba(30,28,26,0.2)]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px] bg-[#FFFFFF] p-1.5 ring-1 ring-[#1E1C1A]/8">
                  <div className="h-full w-full overflow-hidden rounded-[16px] bg-[#FFFFFF]">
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
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1E1C1A]/90 text-[#FFFDFB] transition-colors group-hover:bg-[#DF6B4A]"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
                <div className="px-2.5 pt-4 pb-1">
                  <p className="font-mono-index text-[10px] font-bold tracking-wider text-[#9A3B20] uppercase">
                    {artifact.type}
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#1E1C1A]">{artifact.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#524B47]">
                    {artifact.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Prev / Next Stepping Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[32px] border-2 border-white bg-[#FFFDFB] px-6 py-5 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.16)] sm:px-8">
        <button
          type="button"
          onClick={onBackToContactSheet}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FAF2EE] px-4 py-2.5 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#F7DDD0]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Case Studies</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onStep(-1)}
            disabled={total <= 1}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FAF2EE] px-5 py-2.5 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            disabled={total <= 1}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2.5 text-xs font-medium text-[#FFFDFB] transition-colors hover:bg-[#DF6B4A] disabled:opacity-40"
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
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1E1C1A]/65 p-4 pt-20 backdrop-blur-sm sm:p-8 sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-rise flex max-h-[calc(100dvh-7rem)] w-full max-w-[1060px] flex-col overflow-hidden rounded-[36px] border-2 border-white bg-[#FFFDFB] shadow-[0_40px_100px_-24px_rgba(12,11,9,0.65)]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#1E1C1A]/8 bg-[#FAF2EE] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono-index rounded-full bg-[#FDE7DF] px-3 py-1 text-[10px] font-bold text-[#9A3B20] uppercase">
              {artifact.type}
            </span>
            <span className="font-mono-index text-[11px] text-[#524B47]">
              {study.client} · {study.accession}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close artifact lightbox"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFFDFB] text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="page-scroll flex-1 overflow-y-auto p-5 sm:p-8">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-[26px] bg-[#FFFFFF] p-2 ring-1 ring-[#1E1C1A]/10">
            <div className="h-full w-full overflow-hidden rounded-[20px] bg-[#FFFFFF]">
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
          </div>
          <div className="mt-5">
            <h3 className="font-serif text-2xl text-[#1E1C1A] sm:text-3xl">{artifact.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#524B47]">{artifact.caption}</p>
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1C1A]/55 p-3 pt-20 backdrop-blur-sm sm:p-6 sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-rise flex max-h-[calc(100dvh-7rem)] w-full max-w-[1260px] flex-col overflow-hidden rounded-[38px] border-2 border-white bg-[#FAF2EE] shadow-[0_38px_96px_-26px_rgba(20,18,15,0.55)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E1C1A]/8 bg-[#FFFDFB] px-6 py-4 sm:px-8">
          <div>
            <span className="museum-caption text-[#9A3B20]">Side-by-Side Comparison Sheet</span>
            <h2 className="mt-0.5 font-serif text-2xl text-[#1E1C1A]">
              Comparing {studies.length} {studies.length === 1 ? 'Engagement' : 'Engagements'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClearAll}
              className="cursor-pointer rounded-full bg-[#FAF2EE] px-4 py-1.5 text-xs font-medium text-[#524B47] transition-colors hover:bg-[#F7DDD0] hover:text-[#9A3B20]"
            >
              Clear All
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison sheet"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF2EE] text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB]"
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
                className="flex flex-col justify-between rounded-[32px] border-2 border-white bg-[#FFFDFB] p-5 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.16)] sm:p-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-index rounded-full bg-[#FDE7DF] px-3 py-1 text-[10px] font-bold tabular-nums text-[#9A3B20]">
                      {study.accession} · {study.year}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(study.id)}
                      className="cursor-pointer text-xs text-[#524B47] transition-colors hover:text-[#9A3B20]"
                    >
                      Remove
                    </button>
                  </div>

                  {study.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#FFFFFF] p-1.5 ring-1 ring-[#1E1C1A]/8">
                      <div className="h-full w-full overflow-hidden rounded-[16px] bg-[#FFFFFF]">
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
                    </div>
                  )}

                  <div>
                    <h3 className="font-serif text-2xl leading-snug text-[#1E1C1A]">
                      {study.client}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#9A3B20]">{study.role}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#524B47]">{study.scope}</p>
                  </div>

                  <div className="border-t border-[#1E1C1A]/8 pt-4">
                    <p className="museum-caption text-[#1C5A85]">Key Workflows</p>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#1E1C1A]">
                      {study.workflows.map((wf) => (
                        <li key={wf} className="rounded-[14px] bg-[#FAF2EE] px-3 py-2">
                          {wf}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#1E1C1A]/8 pt-4">
                    <p className="museum-caption text-[#9A3B20]">Outcomes</p>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#1E1C1A]/88">
                      {study.impactHighlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DF6B4A]"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#1E1C1A]/8 pt-4">
                    <p className="museum-caption text-[#543E8E]">Tools</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {study.tools.map((t) => (
                        <span
                          key={t}
                          className="font-mono-index rounded-full bg-[#F0EAFC] px-2.5 py-1 text-[10px] font-bold text-[#543E8E]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenStudyStage(study.id);
                  }}
                  className="mt-6 w-full cursor-pointer rounded-full bg-[#1E1C1A] px-4 py-2.5 text-xs font-medium text-[#FFFDFB] transition-colors hover:bg-[#DF6B4A]"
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
