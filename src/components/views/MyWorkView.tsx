import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import {
  TINY_INTERNET_GIFTS_HANDLE,
  TINY_INTERNET_GIFTS_INSTAGRAM_URL,
  TINY_INTERNET_GIFTS_URL,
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

const RISO_BAND_PLATES = [
  { pattern: 'riso-halftone-cobalt', accent: '#2D3A8C' },
  { pattern: 'riso-halftone-magenta', accent: '#E02B7A' },
  { pattern: 'riso-halftone-ink', accent: '#C81D25' },
] as const;

export function MyWorkView({ onBackToRoom, onSwitchSection, isExiting }: MyWorkViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeTag, setActiveTag] = useState<WorkTag>('All');
  const [stageStudyId, setStageStudyId] = useState<string | null>(null);
  const [lightboxArtifact, setLightboxArtifact] = useState<WorkArtifactItem | null>(null);
  const [activePlateByStudy, setActivePlateByStudy] = useState<Record<string, number>>({});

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
      <div className="mx-auto max-w-[1260px] overflow-x-clip px-4 pt-20 pb-24 sm:px-8 sm:pt-24">
        {/* Top Running Archive Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-2.5 font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#111111] uppercase">
          <span>ISSUE 01 · 02 / THE ARCHIVE</span>
          <span className="text-[#2D3A8C] tabular-nums">
            {filtered.length} {filtered.length === 1 ? 'CASE STUDY' : 'CASE STUDIES'}
          </span>
        </div>

        {activeStageStudy ? (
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
          <>
            <header className="mb-9">
              <div className="relative inline-block">
                <h1 className="font-serif text-5xl leading-[0.94] tracking-[-0.04em] text-[#111111] sm:text-6xl lg:text-[4.5rem]">
                  Proof, Systems &amp;{' '}
                  <em className="italic text-[#2D3A8C]">Real-World Outcomes</em>
                </h1>
                <SquiggleAccent variant="underline" color="#2D3A8C" className="mt-1.5 h-3.5 w-44" />
              </div>

              {/* Crisp Printed Discipline Filter Tabs */}
              <div
                className="mt-6 flex flex-wrap items-center gap-1.5"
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
                      className={`font-mono-index cursor-pointer rounded-[2px] border-[1.5px] border-[#111111] px-3 py-1.5 text-[10.5px] font-medium tracking-[0.06em] uppercase transition-all ${
                        selected
                          ? 'bg-[#111111] text-[#FFFFFF] shadow-[3px_3px_0_#2D3A8C]'
                          : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F6F4EF]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </header>

            {/* Asymmetric Zine-Spread Case-Study Plates */}
            <div key={activeTag} className="space-y-8">
              {filtered.map((study, idx) => {
                const plate = RISO_BAND_PLATES[idx % RISO_BAND_PLATES.length];
                const reverseMedia = idx % 2 === 1;
                const issueNum = String(idx + 1).padStart(2, '0');
                const visualPlates = study.artifactsGallery.filter((item) => Boolean(item.image));
                const activePlateIdx = Math.min(
                  activePlateByStudy[study.id] ?? 0,
                  Math.max(0, visualPlates.length - 1),
                );
                const activePlate = visualPlates[activePlateIdx];
                const displayImage = activePlate?.image ?? study.image;
                const displayAlt = activePlate?.imageAlt ?? study.imageAlt;

                return (
                  <article
                    key={study.id}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className="animate-card-settle group overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[5px_5px_0_#111111] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#111111]"
                  >
                    {/* Spread Top Running Meta Rule */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] bg-[#F6F4EF] px-5 py-2 font-mono-index text-[10px] tracking-[0.12em] uppercase sm:px-7">
                      <span className="font-bold tabular-nums" style={{ color: plate.accent }}>
                        PLATE {issueNum} · {study.client}
                      </span>
                      <span className="tabular-nums text-[#42403C]">
                        {study.accession} / {study.year}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                      {/* Visual Proof Plate OR Bold Text-Only Poster Block */}
                      <div
                        className={`flex flex-col justify-between gap-3 p-5 sm:p-6 lg:col-span-6 ${plate.pattern} ${
                          reverseMedia
                            ? 'border-t-[1.5px] border-[#111111] lg:order-2 lg:border-t-0 lg:border-l-[1.5px]'
                            : 'border-b-[1.5px] border-[#111111] lg:order-1 lg:border-r-[1.5px] lg:border-b-0'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => openStudyStage(study.id)}
                          className="relative flex w-full flex-1 cursor-pointer flex-col justify-between text-left focus:outline-none"
                        >
                          {displayImage ? (
                            <div className="overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-2 shadow-[3px_3px_0_#111111]">
                              <div className="aspect-[16/10] w-full overflow-hidden border border-[#111111]/20 bg-[#FFFFFF]">
                                <ExhibitImage
                                  src={displayImage}
                                  alt={displayAlt}
                                  title={study.client}
                                  caption={study.accession}
                                  subtitle={study.role}
                                  variant="artifact"
                                  fit="contain"
                                  className="transition-transform duration-500 group-hover:scale-[1.02]"
                                />
                              </div>
                            </div>
                          ) : (
                            <div className="flex h-full flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] p-6 text-[#F6F4EF] shadow-[3px_3px_0_#2D3A8C] sm:p-7">
                              <div>
                                <p className="font-mono-index text-[10px] font-bold tracking-[0.14em] text-[#E02B7A] uppercase">
                                  KEY OUTCOMES &amp; DELIVERABLES
                                </p>
                                <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-[#F6F4EF]/90">
                                  {study.impactHighlights.map((highlight) => (
                                    <li key={highlight} className="flex items-start gap-2.5">
                                      <span
                                        aria-hidden="true"
                                        className="font-mono-index text-[11px] font-bold text-[#E02B7A]"
                                      >
                                        —
                                      </span>
                                      <span>{highlight}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </button>

                        {/* Multi-Plate Contact-Sheet Switcher Strip */}
                        {visualPlates.length > 1 && (
                          <div
                            className="grid grid-cols-3 gap-2"
                            role="group"
                            aria-label={`Select proof plate for ${study.client}`}
                          >
                            {visualPlates.map((item, pIdx) => {
                              const isSelected = pIdx === activePlateIdx;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() =>
                                    setActivePlateByStudy((prev) => ({
                                      ...prev,
                                      [study.id]: pIdx,
                                    }))
                                  }
                                  aria-pressed={isSelected}
                                  title={item.title}
                                  className={`cursor-pointer overflow-hidden rounded-[2px] border-[1.5px] bg-[#FFFFFF] p-1 text-left transition-all ${
                                    isSelected
                                      ? 'border-[#111111] shadow-[2px_2px_0_#111111] ring-1 ring-[#111111]'
                                      : 'border-[#111111]/45 opacity-80 hover:border-[#111111] hover:opacity-100'
                                  }`}
                                >
                                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#FFFFFF]">
                                    <img
                                      src={item.image}
                                      alt={item.imageAlt}
                                      loading="lazy"
                                      className="h-full w-full object-contain"
                                    />
                                  </div>
                                  <span className="font-mono-index mt-1 block truncate text-[9px] font-bold tracking-[0.06em] text-[#111111] uppercase">
                                    0{pIdx + 1} · {item.type.split('&')[0].trim()}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 border border-[#111111] bg-[#FFFFFF] px-3 py-1.5 font-mono-index text-[10px] text-[#111111]">
                          <span className="truncate">{study.tools.slice(0, 3).join(' · ')}</span>
                          <span className="shrink-0 font-bold tabular-nums">{study.year}</span>
                        </div>
                      </div>

                      {/* Editorial Zine Copy Column */}
                      <div
                        className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 ${
                          reverseMedia ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div>
                          <p className="font-mono-index text-[10.5px] font-bold tracking-[0.08em] text-[#42403C] uppercase">
                            {study.role}
                          </p>

                          <button
                            type="button"
                            onClick={() => openStudyStage(study.id)}
                            className="mt-2.5 block w-full cursor-pointer text-left focus:outline-none"
                          >
                            <h2 className="font-serif text-3xl leading-[1] tracking-[-0.035em] text-[#111111] transition-colors group-hover:text-[#2D3A8C] sm:text-[2.45rem]">
                              {study.title}
                            </h2>
                          </button>

                          <p className="mt-4 max-w-[52ch] text-sm leading-[1.76] text-[#42403C]">
                            {study.scope}
                          </p>

                          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-index text-[10.5px] text-[#42403C] uppercase">
                            {study.tags.map((tag, tIdx) => (
                              <span key={tag} className="inline-flex items-center gap-2.5">
                                {tIdx > 0 && <span aria-hidden="true">/</span>}
                                <span>{tag}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#111111]/20 pt-4">
                          <span className="font-mono-index text-[10px] font-medium tracking-[0.08em] text-[#42403C] uppercase">
                            {study.workflows.length} Workflows · {study.tools.length} Tools
                            {visualPlates.length > 0
                              ? ` · ${visualPlates.length} Proof ${
                                  visualPlates.length === 1 ? 'Plate' : 'Plates'
                                }`
                              : ''}
                          </span>
                          <button
                            type="button"
                            onClick={() => openStudyStage(study.id)}
                            className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#2D3A8C] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#2D3A8C]"
                          >
                            <span>Open Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Cross-Link Zine Poster Insert: Interactive Microsites / Tiny Internet Gifts */}
            <section
              aria-label="Interactive Microsites — Tiny Internet Gifts"
              className="riso-halftone-magenta mt-12 rounded-[2px] border-[1.5px] border-[#111111] p-3 shadow-[6px_6px_0_#111111] sm:p-5"
            >
              <div className="flex flex-col justify-between gap-6 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 sm:p-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-index text-[10px] font-bold tracking-[0.12em] uppercase">
                    <span className="text-[#E02B7A]">INTERACTIVE MICROSITES · STUDIO</span>
                    <span aria-hidden="true" className="text-[#111111]/30">
                      /
                    </span>
                    <span className="text-[#2D3A8C]">PH ↔ FI</span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-4xl leading-[0.98] tracking-[-0.035em] text-[#111111] sm:text-5xl">
                    Tiny Internet Gifts
                  </h2>
                  <p className="mt-3 max-w-[52ch] text-sm leading-[1.76] text-[#42403C]">
                    A boutique digital studio creating custom mini-websites, dual-timezone
                    postcards, scratch-off countdowns, and blocky kid-friendly reveals—born from a
                    long-distance relationship across Manila and Helsinki and built for partners,
                    kids, and holidays worldwide.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
                  <a
                    href={TINY_INTERNET_GIFTS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-index inline-flex items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#E02B7A] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E02B7A]"
                  >
                    <span>Visit Tiny Internet Gifts</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={TINY_INTERNET_GIFTS_INSTAGRAM_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-index inline-flex items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-3 py-2 text-[10.5px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#E02B7A] hover:text-[#FFFFFF]"
                    >
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Instagram {TINY_INTERNET_GIFTS_HANDLE}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          window.history.replaceState(null, '', '#/sidequests/tiny-internet-gifts');
                        }
                        onSwitchSection('sidequests');
                      }}
                      className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3 py-2 text-[10.5px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
                    >
                      <span>Showcase in Sidequests</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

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
