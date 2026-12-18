import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Columns3,
  Eye,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  WORK_CASE_STUDIES,
  WORK_LENSES,
  WORK_TAGS,
  type SectionId,
  type WorkArtifactItem,
  type WorkCaseStudy,
  type WorkTag,
  type WorkViewLens,
} from '../../data/exhibitionData';
import { prefersReducedMotion } from '../../three/webglUtils';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { SquiggleAccent } from '../SquiggleAccent';
import {
  ArtifactLightbox,
  CaseStudyFullPageStage,
  CompareSheetModal,
} from './MyWorkModals';

interface MyWorkViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

const MAX_COMPARE = 3;

const BAND_PASTELS = [
  {
    matBg: 'bg-[#CDE8F5]/75',
    pillBg: 'bg-[#CDE8F5]',
    pillInk: 'text-[#174E6B]',
    dot: 'bg-[#174E6B]',
  },
  {
    matBg: 'bg-[#F9D8E4]/75',
    pillBg: 'bg-[#F9D8E4]',
    pillInk: 'text-[#7B2547]',
    dot: 'bg-[#7B2547]',
  },
  {
    matBg: 'bg-[#F7F6B8]/75',
    pillBg: 'bg-[#F7F6B8]',
    pillInk: 'text-[#5E5806]',
    dot: 'bg-[#5E5806]',
  },
  {
    matBg: 'bg-[#F7DDD0]/80',
    pillBg: 'bg-[#F7DDD0]',
    pillInk: 'text-[#8C3820]',
    dot: 'bg-[#D94E3B]',
  },
  {
    matBg: 'bg-[#E5DCF7]/80',
    pillBg: 'bg-[#E5DCF7]',
    pillInk: 'text-[#4A337D]',
    dot: 'bg-[#4A337D]',
  },
] as const;

export function MyWorkView({ onBackToRoom, onSwitchSection, isExiting }: MyWorkViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeTag, setActiveTag] = useState<WorkTag>('All');
  const [activeLens, setActiveLens] = useState<WorkViewLens>('Proof');
  const [stageStudyId, setStageStudyId] = useState<string | null>(null);

  const [lightboxArtifact, setLightboxArtifact] = useState<WorkArtifactItem | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const filtered = useMemo(() => {
    return activeTag === 'All'
      ? WORK_CASE_STUDIES
      : WORK_CASE_STUDIES.filter((study) => study.tags.includes(activeTag));
  }, [activeTag]);

  const stageIdx = useMemo(
    () => (stageStudyId ? filtered.findIndex((item) => item.id === stageStudyId) : -1),
    [filtered, stageStudyId],
  );
  const activeStageStudy: WorkCaseStudy | null = stageIdx >= 0 ? filtered[stageIdx] : null;

  const comparedStudies = useMemo(
    () =>
      compareIds
        .map((id) => WORK_CASE_STUDIES.find((s) => s.id === id))
        .filter((s): s is WorkCaseStudy => Boolean(s)),
    [compareIds],
  );

  const scrollTop = useCallback(() => {
    scrollRef.current?.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const openStudyStage = useCallback(
    (id: string) => {
      setStageStudyId(id);
      scrollTop();
    },
    [scrollTop],
  );

  const stepStudy = useCallback(
    (delta: -1 | 1) => {
      if (stageIdx < 0 || filtered.length <= 1) return;
      const next = (stageIdx + delta + filtered.length) % filtered.length;
      setStageStudyId(filtered[next].id);
      setLightboxArtifact(null);
      scrollTop();
    },
    [stageIdx, filtered, scrollTop],
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((item) => item !== id);
        if (next.length === 0) setCompareOpen(false);
        return next;
      }
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, id];
    });
  };

  // Keyboard navigation: Esc unwinds layers cleanly; Left/Right steps case studies in Stage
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
        if (lightboxArtifact) {
          e.stopImmediatePropagation();
          setLightboxArtifact(null);
          return;
        }
        if (compareOpen) {
          e.stopImmediatePropagation();
          setCompareOpen(false);
          return;
        }
        if (stageStudyId) {
          e.stopImmediatePropagation();
          setStageStudyId(null);
          return;
        }
        return;
      }

      if (!stageStudyId || compareOpen || lightboxArtifact) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepStudy(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepStudy(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxArtifact, compareOpen, stageStudyId, stepStudy]);

  const currentLensMeta = WORK_LENSES.find((l) => l.id === activeLens) ?? WORK_LENSES[0];

  return (
    <FullPageShell
      sectionId="my-work"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
      scrollContainerRef={scrollRef}
    >
      <div className="mx-auto max-w-[1280px] overflow-x-clip px-4 pt-24 pb-28 sm:px-8 sm:pt-28">
        {activeStageStudy ? (
          /* FULL-PAGE CASE-STUDY STAGE */
          <CaseStudyFullPageStage
            study={activeStageStudy}
            index={stageIdx}
            total={filtered.length}
            isCompared={compareIds.includes(activeStageStudy.id)}
            canAddCompare={compareIds.length < MAX_COMPARE}
            onToggleCompare={toggleCompare}
            onStep={stepStudy}
            onInspectArtifact={(artifact) => setLightboxArtifact(artifact)}
            onBackToContactSheet={() => {
              setStageStudyId(null);
              scrollTop();
            }}
          />
        ) : (
          /* BOLD EDITORIAL-ZINE CASE-STUDY BANDS */
          <>
            <header className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-index rounded-full bg-[#CDE8F5] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#174E6B] uppercase">
                    [ 02 · selected work ]
                  </span>
                  <span className="font-mono-index rounded-full bg-[#F7F6B8] px-3 py-1 text-[10px] font-medium tracking-[0.08em] text-[#5E5806] uppercase">
                    {filtered.length} {filtered.length === 1 ? 'case study' : 'case studies'}
                  </span>
                </div>
                <div className="relative mt-3.5 inline-block">
                  <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.015em] text-[#1E1C1A] sm:text-6xl lg:text-[4.1rem]">
                    Proof, Systems &amp;{' '}
                    <em className="italic text-[#A63324]">Real-World Outcomes</em>
                  </h1>
                  <SquiggleAccent
                    variant="underline"
                    className="mt-1 h-4 w-44 sm:w-52"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={onBackToRoom}
                className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8] md:self-auto"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Room</span>
              </button>
            </header>

            {/* Sticky Curved Filter + Lens + Compare Strip */}
            <div className="sticky top-[64px] z-30 mb-10 rounded-[30px] border border-[#1E1C1A]/10 bg-[#FFFCF8]/94 p-3.5 shadow-[0_18px_46px_-24px_rgba(30,28,26,0.16)] backdrop-blur-md sm:top-[70px] sm:p-4">
              <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
                {/* Discipline Filter Pills */}
                <div
                  className="flex flex-wrap items-center gap-1.5"
                  role="tablist"
                  aria-label="Filter engagements by discipline"
                >
                  {WORK_TAGS.map((tag) => {
                    const selected = tag === activeTag;
                    return (
                      <button
                        key={tag}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTag(tag)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                          selected
                            ? 'bg-[#1E1C1A] text-[#FFFDFB] shadow-[0_10px_22px_-12px_rgba(30,28,26,0.5)]'
                            : 'bg-[#FAF2EE] text-[#524B47] hover:bg-[#F7DDD0] hover:text-[#1E1C1A]'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>

                {/* View Lens Switcher + Compare Button */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-start xl:justify-end">
                  <div
                    className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#FAF2EE] p-1"
                    role="radiogroup"
                    aria-label="Choose view lens"
                  >
                    {WORK_LENSES.map((lens) => {
                      const isCurrent = lens.id === activeLens;
                      return (
                        <button
                          key={lens.id}
                          type="button"
                          role="radio"
                          aria-checked={isCurrent}
                          title={lens.hint}
                          onClick={() => setActiveLens(lens.id)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                            isCurrent
                              ? 'bg-[#DF6B4A] text-[#FFFDFB] shadow-[0_8px_18px_-10px_rgba(223,107,74,0.75)]'
                              : 'text-[#524B47] hover:text-[#1E1C1A]'
                          }`}
                        >
                          {lens.id === 'Proof' && <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
                          {lens.id === 'Systems' && (
                            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {lens.id === 'Impact' && (
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{lens.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={compareIds.length === 0}
                    onClick={() => setCompareOpen(true)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-45 ${
                      compareIds.length >= 2
                        ? 'bg-[#1E1C1A] text-[#FFFDFB] hover:bg-[#DF6B4A]'
                        : 'bg-[#F0EAFC] text-[#543E8E] hover:bg-[#E5F4FD] hover:text-[#1C5A85]'
                    }`}
                  >
                    <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Compare ({compareIds.length}/{MAX_COMPARE})
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1E1C1A]/6 pt-2 text-[11px] text-[#524B47]">
                <span>
                  Lens:{' '}
                  <strong className="font-mono-index font-bold text-[#1E1C1A]">
                    {currentLensMeta.label.toUpperCase()}
                  </strong>{' '}
                  — {currentLensMeta.hint}
                </span>
                <span className="font-mono-index hidden text-[10px] tracking-wider uppercase sm:inline">
                  Click any band to open full dossier ↗
                </span>
              </div>
            </div>

            {/* Spacious Editorial Case-Study Bands (Zero Horizontal Carousels) */}
            <div key={`${activeTag}-${activeLens}`} className="space-y-8">
              {filtered.map((study, idx) => {
                const isCompared = compareIds.includes(study.id);
                const compareDisabled = !isCompared && compareIds.length >= MAX_COMPARE;
                const palette = BAND_PASTELS[idx % BAND_PASTELS.length];
                const reverseMedia = idx % 2 === 1;

                return (
                  <article
                    key={study.id}
                    style={{ animationDelay: `${idx * 55}ms` }}
                    className="animate-card-settle group relative overflow-hidden rounded-[36px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-5 shadow-[0_22px_56px_-30px_rgba(30,28,26,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_68px_-28px_rgba(30,28,26,0.2)] sm:p-8 lg:p-9"
                  >
                    <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
                      {/* Pastel Cutout Mat + Crisp White Un-Tinted Visual Frame + Scattered Artifact Slips */}
                      <div
                        className={`lg:col-span-6 ${reverseMedia ? 'lg:order-2' : 'lg:order-1'}`}
                      >
                        <button
                          type="button"
                          onClick={() => openStudyStage(study.id)}
                          className="relative block w-full cursor-pointer text-left focus:outline-none"
                        >
                          {/* Intentional Pastel Backing Card */}
                          <div
                            className={`rounded-[30px] p-3.5 sm:p-4 ${palette.matBg}`}
                          >
                            {/* Crisp White Un-tinted Cutout Frame */}
                            <div className="overflow-hidden rounded-[22px] bg-[#FFFFFF] p-2 shadow-[0_16px_38px_-20px_rgba(30,28,26,0.2)] ring-1 ring-[#1E1C1A]/8">
                              <div className="aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#FFFFFF]">
                                <ExhibitImage
                                  src={study.image}
                                  alt={study.imageAlt}
                                  title={study.client}
                                  caption={study.accession}
                                  subtitle={study.role}
                                  badge={`${study.artifactsGallery.length} Artifacts`}
                                  variant="artifact"
                                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                              </div>
                            </div>

                            {/* Scattered Artifact Micro-Previews Strip */}
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {study.artifactsGallery.slice(0, 2).map((art, aIdx) => (
                                  <span
                                    key={art.id}
                                    className="font-mono-index inline-flex items-center gap-1 rounded-full bg-[#FFFFFF]/92 px-2.5 py-0.5 text-[10px] font-medium text-[#1E1C1A] ring-1 ring-[#1E1C1A]/8"
                                  >
                                    <span className="text-[#524B47]">0{aIdx + 1}</span>
                                    <span className="max-w-[140px] truncate">{art.type}</span>
                                  </span>
                                ))}
                              </div>
                              <span className="font-mono-index text-[10px] font-medium text-[#1E1C1A]/80">
                                [ {study.accession} · {study.year} ]
                              </span>
                            </div>
                          </div>
                        </button>
                      </div>

                      {/* Editorial Copy, Role Micro-Tags, Active Lens Details & Clear ↗ Trigger */}
                      <div
                        className={`flex flex-col justify-between lg:col-span-6 ${
                          reverseMedia ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div>
                          {/* Role / Discipline Eyebrow + Compare Chip */}
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`font-mono-index rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase ${palette.pillBg} ${palette.pillInk}`}
                              >
                                {study.client}
                              </span>
                              <span className="font-mono-index text-[11px] font-bold text-[#524B47]">
                                {study.role}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleCompare(study.id)}
                              disabled={compareDisabled}
                              aria-pressed={isCompared}
                              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                                isCompared
                                  ? 'bg-[#1E1C1A] text-[#FFFDFB]'
                                  : 'bg-[#FAF2EE] text-[#524B47] hover:bg-[#F7DDD0] hover:text-[#1E1C1A]'
                              }`}
                            >
                              {isCompared ? (
                                <Check className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <Columns3 className="h-3 w-3" aria-hidden="true" />
                              )}
                              <span>{isCompared ? 'Compared' : 'Compare'}</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => openStudyStage(study.id)}
                            className="mt-4 block w-full cursor-pointer text-left focus:outline-none"
                          >
                            <h2 className="font-serif text-3xl leading-[1.1] text-[#1E1C1A] transition-colors group-hover:text-[#9A3B20] sm:text-[2.15rem]">
                              {study.title}
                            </h2>
                          </button>

                          {/* Dynamic Lens Content */}
                          {activeLens === 'Proof' && (
                            <p className="mt-3.5 text-sm leading-[1.8] text-[#524B47]">
                              {study.scope}
                            </p>
                          )}

                          {activeLens === 'Systems' && (
                            <div className="mt-4 space-y-3">
                              <div className="space-y-1.5">
                                {study.workflows.slice(0, 3).map((wf, wfIdx) => (
                                  <p
                                    key={wf}
                                    className="flex items-center gap-2.5 rounded-[16px] bg-[#FAF2EE] px-3.5 py-2 text-xs font-medium text-[#1E1C1A]"
                                  >
                                    <span className="font-mono-index text-[10px] font-bold text-[#9A3B20]">
                                      0{wfIdx + 1}
                                    </span>
                                    <span>{wf}</span>
                                  </p>
                                ))}
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {study.tools.slice(0, 5).map((tool) => (
                                  <span
                                    key={tool}
                                    className="font-mono-index rounded-full bg-[#F0EAFC] px-2.5 py-0.5 text-[10px] font-bold text-[#543E8E]"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {activeLens === 'Impact' && (
                            <div className="mt-4 space-y-3">
                              <p className="rounded-[20px] bg-[#FAF2EE] px-4 py-3 text-sm leading-relaxed font-medium text-[#1E1C1A]">
                                {study.impactSummary}
                              </p>
                              <ul className="space-y-1.5 text-xs leading-relaxed text-[#524B47]">
                                {study.impactHighlights.slice(0, 2).map((hl) => (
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
                          )}

                          {/* Discipline Tags */}
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {study.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-[#FAF2EE] px-3 py-1 text-[11px] font-medium text-[#524B47]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Clear ↗ Action Trigger Row */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E1C1A]/8 pt-5">
                          <span className="font-mono-index text-[10px] font-bold tracking-wider text-[#524B47] uppercase">
                            {study.artifactsGallery.length} Proof Frames · {study.tools.length}{' '}
                            Tools
                          </span>
                          <button
                            type="button"
                            onClick={() => openStudyStage(study.id)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2.5 text-xs font-medium text-[#FFFDFB] shadow-[0_14px_28px_-14px_rgba(30,28,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#DF6B4A]"
                          >
                            <span>Open Case Study</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Click-to-Zoom Artifact Lightbox */}
      {lightboxArtifact && activeStageStudy && (
        <ArtifactLightbox
          artifact={lightboxArtifact}
          study={activeStageStudy}
          onClose={() => setLightboxArtifact(null)}
        />
      )}

      {/* Side-by-Side Comparison Sheet (up to 3 engagements) */}
      {compareOpen && comparedStudies.length > 0 && (
        <CompareSheetModal
          studies={comparedStudies}
          onRemove={toggleCompare}
          onClearAll={() => {
            setCompareIds([]);
            setCompareOpen(false);
          }}
          onOpenStudyStage={openStudyStage}
          onClose={() => setCompareOpen(false)}
        />
      )}
    </FullPageShell>
  );
}
