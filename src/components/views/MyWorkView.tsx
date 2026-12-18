import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  WORK_CASE_STUDIES,
  WORK_TAGS,
  type SectionId,
  type WorkArtifactItem,
  type WorkCaseStudy,
  type WorkTag,
} from '../../data/exhibitionData';
import { prefersReducedMotion } from '../../three/webglUtils';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { SquiggleAccent } from '../SquiggleAccent';
import { ArtifactLightbox, CaseStudyFullPageStage } from './MyWorkModals';

interface MyWorkViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

const BAND_PASTELS = [
  {
    matBg: 'bg-[#CDE8F5]/75',
    pillBg: 'bg-[#CDE8F5]',
    pillInk: 'text-[#174E6B]',
  },
  {
    matBg: 'bg-[#F9D8E4]/75',
    pillBg: 'bg-[#F9D8E4]',
    pillInk: 'text-[#7B2547]',
  },
  {
    matBg: 'bg-[#F7F6B8]/75',
    pillBg: 'bg-[#F7F6B8]',
    pillInk: 'text-[#5E5806]',
  },
  {
    matBg: 'bg-[#F7DDD0]/80',
    pillBg: 'bg-[#F7DDD0]',
    pillInk: 'text-[#8C3820]',
  },
  {
    matBg: 'bg-[#E5DCF7]/80',
    pillBg: 'bg-[#E5DCF7]',
    pillInk: 'text-[#4A337D]',
  },
] as const;

export function MyWorkView({ onBackToRoom, onSwitchSection, isExiting }: MyWorkViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeTag, setActiveTag] = useState<WorkTag>('All');
  const [stageStudyId, setStageStudyId] = useState<string | null>(null);
  const [lightboxArtifact, setLightboxArtifact] = useState<WorkArtifactItem | null>(null);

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
        if (stageStudyId) {
          e.stopImmediatePropagation();
          setStageStudyId(null);
          return;
        }
        return;
      }

      if (!stageStudyId || lightboxArtifact) return;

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
  }, [lightboxArtifact, stageStudyId, stepStudy]);

  return (
    <FullPageShell
      sectionId="my-work"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
      scrollContainerRef={scrollRef}
    >
      <div className="mx-auto max-w-[1280px] overflow-x-clip px-4 pt-16 pb-24 sm:px-8 sm:pt-20">
        {activeStageStudy ? (
          /* FULL-PAGE CASE-STUDY STAGE */
          <CaseStudyFullPageStage
            study={activeStageStudy}
            index={stageIdx}
            total={filtered.length}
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
            <header className="mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-index rounded-full bg-[#CDE8F5] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#174E6B] uppercase">
                  [ 02 · selected work ]
                </span>
                <span className="font-mono-index rounded-full bg-[#F7F6B8] px-3 py-1 text-[10px] font-medium tracking-[0.08em] text-[#5E5806] uppercase">
                  {filtered.length} {filtered.length === 1 ? 'case study' : 'case studies'}
                </span>
              </div>

              <div className="relative mt-2.5 inline-block">
                <h1 className="font-serif text-4xl leading-[0.98] tracking-[-0.015em] text-[#1E1C1A] sm:text-5xl lg:text-[3.55rem]">
                  Proof, Systems &amp;{' '}
                  <em className="italic text-[#A63324]">Real-World Outcomes</em>
                </h1>
                <SquiggleAccent
                  variant="underline"
                  className="mt-1 h-3.5 w-40 sm:w-48"
                />
              </div>

              {/* Single Quiet, Borderless Discipline Filter Row */}
              <div
                className="mt-4 flex flex-wrap items-center gap-1.5"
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
                          ? 'bg-[#1E1C1A] text-[#FFFDFB] shadow-[0_10px_22px_-12px_rgba(30,28,26,0.45)]'
                          : 'bg-[#FAF2EE] text-[#524B47] hover:bg-[#F7DDD0] hover:text-[#1E1C1A]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </header>

            {/* Spacious Editorial Case-Study Bands (Zero Horizontal Carousels) */}
            <div key={activeTag} className="space-y-6">
              {filtered.map((study, idx) => {
                const palette = BAND_PASTELS[idx % BAND_PASTELS.length];
                const reverseMedia = idx % 2 === 1;

                return (
                  <article
                    key={study.id}
                    style={{ animationDelay: `${idx * 55}ms` }}
                    className="animate-card-settle group relative overflow-hidden rounded-[36px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-5 shadow-[0_22px_56px_-30px_rgba(30,28,26,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_68px_-28px_rgba(30,28,26,0.2)] sm:p-7 lg:p-8"
                  >
                    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-9">
                      {/* Pastel Cutout Mat + Crisp White Un-Tinted Visual Frame + Artifact Slips */}
                      <div
                        className={`lg:col-span-6 ${reverseMedia ? 'lg:order-2' : 'lg:order-1'}`}
                      >
                        <button
                          type="button"
                          onClick={() => openStudyStage(study.id)}
                          className="relative block w-full cursor-pointer text-left focus:outline-none"
                        >
                          <div className={`rounded-[30px] p-3.5 sm:p-4 ${palette.matBg}`}>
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

                      {/* Editorial Copy, Role Micro-Tags & Clear ↗ Trigger */}
                      <div
                        className={`flex flex-col justify-between lg:col-span-6 ${
                          reverseMedia ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div>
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
                            onClick={() => openStudyStage(study.id)}
                            className="mt-3.5 block w-full cursor-pointer text-left focus:outline-none"
                          >
                            <h2 className="font-serif text-3xl leading-[1.1] text-[#1E1C1A] transition-colors group-hover:text-[#9A3B20] sm:text-[2.1rem]">
                              {study.title}
                            </h2>
                          </button>

                          <p className="mt-3 text-sm leading-[1.78] text-[#524B47]">
                            {study.scope}
                          </p>

                          {/* Discipline Tags */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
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
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E1C1A]/8 pt-4">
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
    </FullPageShell>
  );
}
