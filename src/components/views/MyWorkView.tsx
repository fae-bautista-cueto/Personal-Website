import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Award,
  Calendar,
  Download,
  ExternalLink,
  MapPin,
  X,
} from 'lucide-react';
import {
  ABOUT_ME_DATA,
  CERT_ISSUER_GROUPS,
  getActivePortraitImage,
  WORK_CASE_STUDIES,
  WORK_LENSES,
  WORK_TAGS,
  type CertIssuerGroupFilter,
  type CertificationItem,
  type LegalPageId,
  type SectionId,
  type WorkCaseStudy,
  type WorkTag,
  type WorkViewLens,
} from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { NextRoomFooter } from '../NextRoomFooter';
import { CaseStudySpreadModal } from './MyWorkModals';

interface MyWorkViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  onOpenLegal: (page: LegalPageId) => void;
  isExiting: boolean;
}

type CvTabId = 'experience' | 'education' | 'certifications' | 'skills';

const CV_TABS: { id: CvTabId; num: string; label: string }[] = [
  { id: 'experience', num: '01', label: 'Experience' },
  { id: 'education', num: '02', label: 'Education' },
  { id: 'certifications', num: '03', label: 'Certifications' },
  { id: 'skills', num: '04', label: 'Skills & Tools' },
];

export function MyWorkView({
  onBackToRoom,
  onSwitchSection,
  onOpenLegal,
  isExiting,
}: MyWorkViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const caseStudiesSectionRef = useRef<HTMLElement | null>(null);

  const [portraitSrc] = useState<string>(() => getActivePortraitImage());
  const [activeCvTab, setActiveCvTab] = useState<CvTabId>('experience');
  const [certIssuerFilter, setCertIssuerFilter] = useState<CertIssuerGroupFilter>('All');
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [activeTag, setActiveTag] = useState<WorkTag>('All');
  const [activeLens, setActiveLens] = useState<WorkViewLens>('Proof');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<WorkCaseStudy | null>(null);
  const [caseLightboxOpen, setCaseLightboxOpen] = useState(false);

  const currentRole = useMemo(
    () => ABOUT_ME_DATA.experience.find((role) => role.isCurrent) ?? ABOUT_ME_DATA.experience[0],
    [],
  );

  const priorExperience = useMemo(
    () => ABOUT_ME_DATA.experience.filter((role) => role.id !== currentRole.id),
    [currentRole.id],
  );

  const filteredCerts = useMemo(() => {
    if (certIssuerFilter === 'All') return ABOUT_ME_DATA.certifications;
    return ABOUT_ME_DATA.certifications.filter((c) => c.issuerGroup === certIssuerFilter);
  }, [certIssuerFilter]);

  const filteredCases = useMemo(() => {
    if (activeTag === 'All') return WORK_CASE_STUDIES;
    return WORK_CASE_STUDIES.filter((cs) => cs.tags.includes(activeTag));
  }, [activeTag]);

  const openCaseStudyById = (caseStudyId: string) => {
    const found = WORK_CASE_STUDIES.find((c) => c.id === caseStudyId);
    if (found) {
      setSelectedCaseStudy(found);
    } else {
      caseStudiesSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!selectedCert && !selectedCaseStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (caseLightboxOpen) return;
        e.stopImmediatePropagation();
        if (selectedCert) setSelectedCert(null);
        else if (selectedCaseStudy) setSelectedCaseStudy(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [selectedCert, selectedCaseStudy, caseLightboxOpen]);

  const selectedCaseIndex = selectedCaseStudy
    ? WORK_CASE_STUDIES.findIndex((cs) => cs.id === selectedCaseStudy.id)
    : -1;

  const stepSelectedCase = (delta: -1 | 1) => {
    if (selectedCaseIndex < 0) return;
    const nextIdx = (selectedCaseIndex + delta + WORK_CASE_STUDIES.length) % WORK_CASE_STUDIES.length;
    setSelectedCaseStudy(WORK_CASE_STUDIES[nextIdx]);
  };

  const handleDownloadCv = () => {
    if (ABOUT_ME_DATA.cvPdfUrl) {
      const a = document.createElement('a');
      a.href = ABOUT_ME_DATA.cvPdfUrl;
      a.download = 'Faye-Bautista-CV.pdf';
      a.click();
      return;
    }
    window.print();
  };

  return (
    <FullPageShell
      sectionId="my-work"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
      scrollContainerRef={scrollRef}
    >
      {/* ================================================================== */}
      {/* SCREEN EDITORIAL VIEW (hidden when printing CV)                    */}
      {/* ================================================================== */}
      <div className="no-print mx-auto max-w-[1140px] px-4 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] sm:px-8 sm:pt-28 sm:pb-24">
        {/* Top Running Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 pb-3.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] uppercase">
          <span>02 / My Work</span>
          <span>Operations · Marketing · Systems</span>
        </div>

        {/* ================================================================ */}
        {/* STREAMLINED MASTHEAD                                             */}
        {/* ================================================================ */}
        <header className="museum-card overflow-hidden">
          <div className="grid grid-cols-1 items-center gap-7 p-5 sm:p-10 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-9">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-index text-[10.5px] tracking-[0.12em] text-[#78716C] uppercase">
                <span className="inline-flex items-center gap-1.5 text-[#7C4A42]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>{ABOUT_ME_DATA.location}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{ABOUT_ME_DATA.availabilitySummary}</span>
              </div>

              <h1 className="font-serif mt-3 text-[2.25rem] leading-[1.04] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl lg:text-[3.5rem]">
                {ABOUT_ME_DATA.fullName}
              </h1>
              <p className="mt-2 font-serif text-base italic text-[#57534E] sm:text-xl">
                {ABOUT_ME_DATA.positioning}
              </p>

              <p className="mt-4 max-w-[60ch] text-base leading-[1.78] text-[#57534E] sm:text-[14.5px]">
                {ABOUT_ME_DATA.bio}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadCv}
                  className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 sm:min-h-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </button>
                <a
                  href={ABOUT_ME_DATA.calendlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#1C1917]/18 bg-[#FAF8F5] px-5 py-2 text-[10.5px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/40 sm:min-h-0"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Book a Call</span>
                  <ExternalLink className="h-3 w-3 text-[#78716C]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hidden lg:col-span-3 lg:block">
              <div className="overflow-hidden rounded-[8px] border border-[#1C1917]/12 bg-[#EDE9E1]/40 p-1.5">
                <div className="aspect-[4/5] overflow-hidden rounded-[5px]">
                  <ExhibitImage
                    src={portraitSrc}
                    alt="Faye Bautista portrait"
                    title="Faye Bautista"
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ================================================================ */}
        {/* HIGHLIGHTED CURRENT EXPERIENCE BANNER — RIPEOS LLC               */}
        {/* ================================================================ */}
        <section
          aria-label="Current role at RIPEOS LLC"
          className="mt-8 overflow-hidden rounded-[12px] border border-[#1C1917]/20 bg-[#1C1917] text-[#FAF8F5] shadow-[0_18px_48px_rgba(28,25,23,0.14)]"
        >
          {/* Top Accent Rule */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF8F5]/12 px-5 py-3 font-mono-index text-[10px] tracking-[0.16em] uppercase sm:px-10 sm:py-3.5">
            <span className="text-[#E8D6D1]">Current Experience</span>
            <span className="tabular-nums text-[#FAF8F5]/65">{currentRole.period}</span>
          </div>

          <div className="p-5 sm:p-10">
            <div className="flex flex-col justify-between gap-3.5 border-b border-[#FAF8F5]/12 pb-5 sm:gap-4 sm:pb-6 lg:flex-row lg:items-end">
              <div>
                <h2 className="font-serif text-[2.05rem] leading-[1.06] font-normal tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
                  {currentRole.organization}
                </h2>
                <p className="mt-1.5 font-serif text-lg italic text-[#E8D6D1] sm:mt-2 sm:text-[1.4rem]">
                  {currentRole.role}
                </p>
              </div>
              {currentRole.subtitleNote && (
                <p className="font-mono-index max-w-[38ch] text-[10.5px] leading-relaxed tracking-[0.08em] text-[#FAF8F5]/72 uppercase lg:text-right">
                  {currentRole.subtitleNote}
                </p>
              )}
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-3.5 text-base leading-[1.72] text-[#FAF8F5]/86 sm:text-[14px] md:grid-cols-2">
              {currentRole.highlights.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="font-mono-index mt-0.5 shrink-0 text-[10.5px] tabular-nums text-[#E8D6D1]/80"
                  >
                    0{idx + 1}
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {currentRole.tools && currentRole.tools.length > 0 && (
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#FAF8F5]/12 pt-5 font-mono-index text-[10px] tracking-[0.12em] text-[#FAF8F5]/62 uppercase">
                <span className="text-[#E8D6D1]">Stack</span>
                <span aria-hidden="true">·</span>
                {currentRole.tools.map((tool, idx) => (
                  <span key={tool} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true">/</span>}
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ================================================================ */}
        {/* SELECTED PORTFOLIO CASE STUDIES (DEDUPLICATED VISUAL PROOF)      */}
        {/* ================================================================ */}
        <section
          ref={caseStudiesSectionRef}
          aria-label="Selected portfolio case studies"
          className="mt-16"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#1C1917]/12 pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#7C4A42] uppercase">
                Visual Proof · {WORK_CASE_STUDIES.length} Selected Case Studies
              </p>
              <h2 className="font-serif mt-1.5 text-3xl font-normal tracking-[-0.015em] text-[#1C1917] sm:text-4xl">
                Selected Work
              </h2>
            </div>

            {/* Lens Toggle */}
            <div
              role="group"
              aria-label="Case study lens"
              className="inline-flex self-start rounded-full border border-[#1C1917]/12 bg-[#FAF8F5] p-1 md:self-auto"
            >
              {WORK_LENSES.map((lens) => {
                const isActive = activeLens === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    onClick={() => setActiveLens(lens.id)}
                    aria-pressed={isActive}
                    title={lens.hint}
                    className={`font-mono-index min-h-[40px] cursor-pointer rounded-full px-3.5 py-1 text-[10px] tracking-[0.12em] uppercase transition-colors whitespace-nowrap sm:min-h-0 ${
                      isActive
                        ? 'bg-[#1C1917] font-medium text-[#FAF8F5]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tag Filter Bar */}
          <div
            role="group"
            aria-label="Filter case studies"
            className="page-scroll mt-4 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {WORK_TAGS.map((tag) => {
              const isActive = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  aria-pressed={isActive}
                  className={`font-mono-index min-h-[40px] shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors whitespace-nowrap sm:min-h-0 ${
                    isActive
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                      : 'border-[#1C1917]/14 bg-[#FAF8F5] text-[#57534E] hover:border-[#1C1917]/32 hover:text-[#1C1917]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          {/* Editorial Case Study Grid */}
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredCases.map((study) => (
              <article
                key={study.id}
                onClick={() => setSelectedCaseStudy(study)}
                className="museum-card-interactive group flex cursor-pointer flex-col overflow-hidden"
              >
                {activeLens === 'Proof' && study.image && (
                  <div className="border-b border-[#1C1917]/10 bg-[#EDE9E1]/50 p-3">
                    <div className="aspect-[16/10] overflow-hidden rounded-[6px]">
                      <ExhibitImage
                        src={study.image}
                        alt={study.imageAlt}
                        title={study.client}
                      />
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-index text-[10px] tracking-[0.14em] uppercase">
                      <span className="tabular-nums text-[#7C4A42]">
                        {study.accession} · {study.client}
                      </span>
                      <span className="tabular-nums text-[#78716C]">{study.year}</span>
                    </div>

                    <h3 className="font-serif mt-2.5 text-[1.55rem] leading-[1.16] font-medium text-[#1C1917] transition-opacity group-hover:opacity-75">
                      {study.title}
                    </h3>
                    <p className="font-mono-index mt-1 text-[10.5px] text-[#78716C]">
                      {study.role}
                    </p>

                    {activeLens === 'Proof' && (
                      <p className="mt-3 text-base leading-relaxed text-[#57534E] sm:text-sm">
                        {study.impactSummary}
                      </p>
                    )}

                    {activeLens === 'Systems' && (
                      <ul className="mt-3.5 space-y-1.5 text-base leading-relaxed text-[#57534E] sm:text-sm">
                        {study.workflows.map((wf) => (
                          <li key={wf} className="flex items-start gap-2">
                            <span className="font-mono-index text-[#7C4A42]" aria-hidden="true">
                              →
                            </span>
                            <span>{wf}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {activeLens === 'Impact' && (
                      <ul className="mt-3.5 space-y-1.5 text-base leading-relaxed text-[#57534E] sm:text-sm">
                        {study.impactHighlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="font-mono-index text-[#3F5240]" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#1C1917]/10 pt-4 font-mono-index text-[10px] tracking-[0.12em] uppercase">
                    <span className="truncate text-[#78716C]">
                      {study.artifactsGallery.length}{' '}
                      {study.artifactsGallery.length === 1 ? 'plate' : 'plates'}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[#1C1917] transition-colors group-hover:text-[#7C4A42]">
                      <span>Inspect Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* COMPACT CREDENTIALS & CAREER LEDGER (ZERO DUPLICATE PHOTOS/WALLS)*/}
        {/* ================================================================ */}
        <section aria-label="Experience and credentials" className="mt-16">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1C1917]/12 pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                Curriculum Vitae · Index
              </p>
              <h2 className="font-serif mt-1.5 text-3xl font-normal tracking-[-0.015em] text-[#1C1917] sm:text-4xl">
                Background &amp; Credentials
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="CV sections"
              className="page-scroll flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[#1C1917]/12 bg-[#FAF8F5] p-1 sm:inline-flex sm:flex-wrap sm:overflow-visible"
            >
              {CV_TABS.map((tab) => {
                const isActive = activeCvTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCvTab(tab.id)}
                    className={`font-mono-index min-h-[40px] cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 sm:min-h-0 ${
                      isActive
                        ? 'bg-[#1C1917] font-medium text-[#FAF8F5]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <span className={isActive ? 'text-[#E8D6D1]' : 'text-[#78716C]'}>
                      {tab.num}
                    </span>{' '}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7">
            {/* TAB 01: CONCISE PRIOR ROLES + PREVIOUS PROJECTS LEDGER */}
            {activeCvTab === 'experience' && (
              <div className="space-y-8">
                <div className="museum-card divide-y divide-[#1C1917]/10 px-6 sm:px-8">
                  {priorExperience.map((item) => (
                    <article
                      key={item.id}
                      className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:gap-6"
                    >
                      <div className="md:col-span-4">
                        <p className="font-mono-index text-[10.5px] tabular-nums text-[#7C4A42]">
                          {item.period}
                        </p>
                        <h3 className="font-serif mt-1 text-[1.35rem] leading-snug font-medium text-[#1C1917]">
                          {item.organization}
                        </h3>
                        <p className="text-xs text-[#57534E]">{item.role}</p>
                        <p className="font-mono-index mt-1 text-[10px] text-[#78716C]">
                          {item.location}
                        </p>
                      </div>

                      <div className="flex flex-col justify-between gap-3 md:col-span-8">
                        <ul className="space-y-1.5 text-base leading-relaxed text-[#57534E] sm:text-sm">
                          {item.highlights.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="font-mono-index mt-0.5 text-[11px] text-[#78716C]"
                              >
                                —
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {item.caseStudyId && (
                          <div>
                            <button
                              type="button"
                              onClick={() => openCaseStudyById(item.caseStudyId!)}
                              className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-1 text-[10px] tracking-[0.12em] text-[#1C1917] uppercase underline decoration-[#7C4A42]/50 underline-offset-4 transition-colors hover:text-[#7C4A42] sm:min-h-0"
                            >
                              <span>View Case Study</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                {/* Previous Projects */}
                <div>
                  <p className="font-mono-index mb-3 text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                    Selected Previous Projects
                  </p>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {ABOUT_ME_DATA.previousProjects.map((proj) => (
                      <article key={proj.id} className="museum-card p-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-serif text-[1.35rem] font-medium text-[#1C1917]">
                            {proj.client}
                          </h3>
                          {proj.category && (
                            <span className="font-mono-index text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
                              {proj.category}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-base leading-relaxed text-[#57534E] sm:text-sm">
                          {proj.detail}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 02: EDUCATION & COMPLETED UPSKILLING */}
            {activeCvTab === 'education' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  {ABOUT_ME_DATA.education.map((edu) => (
                    <article key={edu.id} className="museum-card p-6 sm:p-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-[1.5rem] leading-snug font-medium text-[#1C1917]">
                          {edu.institution}
                        </h3>
                        {edu.period && (
                          <span className="font-mono-index text-[10.5px] tabular-nums text-[#7C4A42]">
                            {edu.period}
                          </span>
                        )}
                      </div>
                      <ul className="mt-3 space-y-1.5 text-base text-[#57534E] sm:text-sm">
                        {edu.programs.map((prog) => (
                          <li key={prog}>— {prog}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className="museum-card p-6 sm:p-7 lg:col-span-5">
                  <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#7C4A42] uppercase">
                    Completed Upskilling
                  </p>
                  <ul className="mt-4 divide-y divide-[#1C1917]/10 border-t border-[#1C1917]/10">
                    {ABOUT_ME_DATA.completedUpskilling.map((item) => (
                      <li key={item.id} className="py-3">
                        <p className="text-base font-medium text-[#1C1917] sm:text-sm">{item.title}</p>
                        <p className="font-mono-index mt-0.5 text-[10px] text-[#78716C] uppercase">
                          {item.provider}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 03: CERTIFICATIONS */}
            {activeCvTab === 'certifications' && (
              <div className="space-y-5">
                <div className="page-scroll flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {CERT_ISSUER_GROUPS.map((group) => {
                    const isActive = certIssuerFilter === group;
                    return (
                      <button
                        key={group}
                        type="button"
                        onClick={() => setCertIssuerFilter(group)}
                        className={`font-mono-index min-h-[40px] shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors whitespace-nowrap sm:min-h-0 ${
                          isActive
                            ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                            : 'border-[#1C1917]/14 bg-[#FAF8F5] text-[#57534E] hover:border-[#1C1917]/32'
                        }`}
                      >
                        {group}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCerts.map((cert) => (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="museum-card-interactive flex cursor-pointer flex-col justify-between p-5 text-left"
                    >
                      <div>
                        <p className="font-mono-index text-[10px] tracking-[0.12em] text-[#7C4A42] uppercase">
                          {cert.issuer}
                        </p>
                        <h3 className="font-serif mt-1.5 text-[1.3rem] leading-snug font-medium text-[#1C1917]">
                          {cert.title}
                        </h3>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-[#1C1917]/10 pt-3 font-mono-index text-[10px] text-[#78716C] uppercase">
                        <span>{cert.dateLabel ?? 'Verified'}</span>
                        <span>Inspect →</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 04: CORE SKILLS & TOOL PROFICIENCIES */}
            {activeCvTab === 'skills' && (
              <div className="space-y-6">
                <div className="museum-card p-6 sm:p-7">
                  <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#7C4A42] uppercase">
                    Core Capabilities
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[15px] text-[#1C1917]">
                    {ABOUT_ME_DATA.coreSkills.map((skill, idx) => (
                      <span key={skill} className="inline-flex items-center gap-4">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-[#1C1917]/25">
                            ·
                          </span>
                        )}
                        <span className="font-serif text-[1.25rem]">{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {ABOUT_ME_DATA.toolProficiencies.map((group) => (
                    <article key={group.category} className="museum-card p-6">
                      <h3 className="font-mono-index text-[10.5px] tracking-[0.14em] text-[#7C4A42] uppercase">
                        {group.category}
                      </h3>
                      <p className="mt-3 text-base leading-[1.82] text-[#57534E] sm:text-sm sm:leading-[1.85]">
                        {group.items.join(' · ')}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <NextRoomFooter
          currentSection="my-work"
          onSwitchSection={onSwitchSection}
          onOpenLegal={onOpenLegal}
        />
      </div>

      {/* ================================================================== */}
      {/* PRINTABLE CV SHEET (shown on window.print())                       */}
      {/* ================================================================== */}
      <div className="print-only hidden bg-white p-8 text-[#1C1917]">
        <div className="border-b border-[#1C1917]/20 pb-4">
          <h1 className="font-serif text-3xl font-medium">{ABOUT_ME_DATA.fullName}</h1>
          <p className="mt-1 text-sm text-[#57534E]">{ABOUT_ME_DATA.positioning}</p>
          <p className="mt-1 text-xs text-[#78716C]">
            {ABOUT_ME_DATA.location} · {ABOUT_ME_DATA.email} · {ABOUT_ME_DATA.portfolioLabel}
          </p>
        </div>

        <section className="mt-5">
          <h2 className="font-mono-index text-xs tracking-widest uppercase">Experience</h2>
          <div className="mt-3 space-y-4">
            {ABOUT_ME_DATA.experience.map((item) => (
              <div key={item.id}>
                <div className="flex items-baseline justify-between gap-2">
                  <strong className="text-sm">
                    {item.organization} — {item.role}
                  </strong>
                  <span className="text-xs text-[#57534E]">{item.period}</span>
                </div>
                <p className="text-xs text-[#78716C]">
                  {item.subtitleNote ?? item.location}
                </p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-[#1C1917]/85">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="font-mono-index text-xs tracking-widest uppercase">Education</h2>
          <div className="mt-2 space-y-2 text-xs">
            {ABOUT_ME_DATA.education.map((edu) => (
              <div key={edu.id}>
                <strong>{edu.institution}</strong> — {edu.programs.join('; ')}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Certificate Detail Modal (portaled above NavBar so it never overlaps navigation) */}
      {selectedCert &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1C1917]/50 p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-[4px]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-modal-rise museum-card page-scroll max-h-[88dvh] w-full max-w-lg overflow-y-auto p-5 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono-index inline-flex items-center gap-1.5 text-[10px] tracking-[0.14em] text-[#7C4A42] uppercase">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{selectedCert.issuer}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close credential dialog"
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1C1917]/14 text-[#1C1917] transition-colors hover:bg-[#EDE9E1] sm:h-9 sm:w-9"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <h3 className="font-serif mt-4 text-2xl leading-snug font-normal text-[#1C1917] sm:text-3xl">
                {selectedCert.title}
              </h3>
              <p className="font-mono-index mt-3 text-[10.5px] tracking-[0.12em] text-[#78716C] uppercase">
                {selectedCert.issuerGroup}
                {selectedCert.dateLabel ? ` · ${selectedCert.dateLabel}` : ''}
              </p>
              {selectedCert.image && (
                <div className="mt-6 aspect-[16/10] overflow-hidden rounded-[8px] border border-[#1C1917]/10">
                  <ExhibitImage
                    src={selectedCert.image}
                    alt={selectedCert.imageAlt}
                    title={selectedCert.title}
                    variant="certificate"
                    fit="contain"
                  />
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}

      {/* Case Study Spread Modal */}
      {selectedCaseStudy && selectedCaseIndex >= 0 && (
        <CaseStudySpreadModal
          study={selectedCaseStudy}
          index={selectedCaseIndex}
          total={WORK_CASE_STUDIES.length}
          prevStudyTitle={
            WORK_CASE_STUDIES[
              (selectedCaseIndex - 1 + WORK_CASE_STUDIES.length) % WORK_CASE_STUDIES.length
            ]?.client
          }
          nextStudyTitle={
            WORK_CASE_STUDIES[(selectedCaseIndex + 1) % WORK_CASE_STUDIES.length]?.client
          }
          onStepProject={stepSelectedCase}
          onClose={() => {
            setCaseLightboxOpen(false);
            setSelectedCaseStudy(null);
          }}
          lightboxOpen={caseLightboxOpen}
          onLightboxOpenChange={setCaseLightboxOpen}
        />
      )}
    </FullPageShell>
  );
}
