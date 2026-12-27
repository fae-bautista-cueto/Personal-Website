import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  Instagram,
} from 'lucide-react';
import {
  ABOUT_ME_DATA,
  CERT_ISSUER_GROUPS,
  TINY_INTERNET_GIFTS_HANDLE,
  TINY_INTERNET_GIFTS_INSTAGRAM_URL,
  TINY_INTERNET_GIFTS_URL,
  WORK_CASE_STUDIES,
  WORK_TAGS,
  type CertIssuerGroupFilter,
  type SectionId,
  type WorkCaseStudy,
  type WorkTag,
} from '../../data/exhibitionData';
import { prefersReducedMotion } from '../../three/webglUtils';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { NextRoomFooter } from '../NextRoomFooter';
import { CaseStudySpreadModal } from './MyWorkModals';

interface MyWorkViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

type CvTabId = 'experience' | 'skills' | 'credentials';

const CATALOG_SWATCHES = [
  { swatch: '#D9E2D5', ink: '#3F5240' },
  { swatch: '#E8D6D1', ink: '#7C4A42' },
  { swatch: '#D7E2E8', ink: '#395261' },
  { swatch: '#EFE7CE', ink: '#6B5B35' },
] as const;

export function MyWorkView({ onBackToRoom, onSwitchSection, isExiting }: MyWorkViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const portfolioSectionRef = useRef<HTMLElement | null>(null);

  const [cvTab, setCvTab] = useState<CvTabId>('experience');
  const [certFilter, setCertFilter] = useState<CertIssuerGroupFilter>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [activeTag, setActiveTag] = useState<WorkTag>('All');
  const [modalStudyId, setModalStudyId] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const filteredCerts = useMemo(() => {
    if (certFilter === 'All') return ABOUT_ME_DATA.certifications;
    return ABOUT_ME_DATA.certifications.filter((cert) => cert.issuerGroup === certFilter);
  }, [certFilter]);

  const filteredStudies = useMemo(() => {
    return activeTag === 'All'
      ? WORK_CASE_STUDIES
      : WORK_CASE_STUDIES.filter((study) => study.tags.includes(activeTag));
  }, [activeTag]);

  const modalIdx = useMemo(
    () => (modalStudyId ? filteredStudies.findIndex((item) => item.id === modalStudyId) : -1),
    [filteredStudies, modalStudyId],
  );
  const activeModalStudy: WorkCaseStudy | null =
    modalIdx >= 0 ? filteredStudies[modalIdx] : null;

  const prevStudy =
    modalIdx >= 0 && filteredStudies.length > 1
      ? filteredStudies[(modalIdx - 1 + filteredStudies.length) % filteredStudies.length]
      : null;
  const nextStudy =
    modalIdx >= 0 && filteredStudies.length > 1
      ? filteredStudies[(modalIdx + 1) % filteredStudies.length]
      : null;

  const handleOpenStudy = useCallback((id: string) => {
    setModalStudyId(id);
    setLightboxOpen(false);
  }, []);

  const handleCloseModal = useCallback(() => {
    setLightboxOpen(false);
    setModalStudyId(null);
  }, []);

  const handleStepProject = useCallback(
    (delta: -1 | 1) => {
      if (modalIdx < 0 || filteredStudies.length <= 1) return;
      const next = (modalIdx + delta + filteredStudies.length) % filteredStudies.length;
      setLightboxOpen(false);
      setModalStudyId(filteredStudies[next].id);
    },
    [modalIdx, filteredStudies],
  );

  const handleDownloadCv = () => {
    if (ABOUT_ME_DATA.cvPdfUrl) {
      const link = document.createElement('a');
      link.href = ABOUT_ME_DATA.cvPdfUrl;
      link.download = 'Faye-Bautista-CV.pdf';
      link.click();
      return;
    }
    window.print();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ABOUT_ME_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const scrollToPortfolio = () => {
    const scroller = scrollRef.current;
    const target = portfolioSectionRef.current;
    if (!scroller || !target) return;
    const scrollerRect = scroller.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const nextTop = scroller.scrollTop + (targetRect.top - scrollerRect.top) - 82;
    scroller.scrollTo({
      top: Math.max(0, nextTop),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <FullPageShell
      sectionId="my-work"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
      scrollContainerRef={scrollRef}
      disableScroll={Boolean(activeModalStudy)}
    >
      <div className="mx-auto max-w-[1240px] overflow-x-clip px-4 pt-24 pb-24 sm:px-8 sm:pt-28">
        {/* Top Running Archive Header */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 pb-3.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] uppercase">
          <span>02 / My Work &amp; Curriculum Vitae</span>
          <span className="text-[#3F5240]">{ABOUT_ME_DATA.location}</span>
        </div>

        {/* ================================================================ */}
        {/* 1. CV MASTHEAD & DOWNLOADABLE RESUME HEADER                      */}
        {/* ================================================================ */}
        <section
          aria-label="Curriculum Vitae & Professional Overview"
          className="print-card-flat museum-card overflow-hidden"
        >
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#3F5240] uppercase">
                  In This Issue · Experience, CV &amp; Client Archive
                </p>

                <h1 className="font-serif mt-3 text-4xl leading-[1.04] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl lg:text-[3.65rem]">
                  {ABOUT_ME_DATA.fullName}{' '}
                  <span className="block text-2xl font-normal italic text-[#78716C] sm:inline sm:text-3xl">
                    ({ABOUT_ME_DATA.legalName})
                  </span>
                </h1>

                <p className="mt-3.5 font-mono-index text-[11px] tracking-[0.1em] text-[#57534E] uppercase">
                  {ABOUT_ME_DATA.positioning}
                </p>

                <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.8] text-[#57534E]">
                  {ABOUT_ME_DATA.bio}
                </p>
              </div>

              {/* Primary Recruiter / Client Actions */}
              <div className="no-print flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadCv}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2.5 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity duration-200 hover:opacity-88"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV</span>
                  </button>

                  <a
                    href={ABOUT_ME_DATA.calendlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-index inline-flex items-center gap-1.5 rounded-full border border-[#1C1917]/16 bg-[#D9E2D5]/55 px-4 py-2.5 text-[10.5px] tracking-[0.1em] text-[#1C1917] uppercase transition-colors duration-200 hover:border-[#1C1917]/32 hover:bg-[#D9E2D5]/85"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>30-min Call</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/14 bg-[#FAF8F5] px-3.5 py-1.5 text-[10.5px] tracking-[0.04em] text-[#57534E] transition-colors duration-200 hover:border-[#1C1917]/30 hover:text-[#1C1917]"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#3F5240]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#78716C]" aria-hidden="true" />
                    )}
                    <span>{copiedEmail ? 'copied ✓' : ABOUT_ME_DATA.email}</span>
                  </button>

                  <button
                    type="button"
                    onClick={scrollToPortfolio}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/14 bg-[#FAF8F5] px-3.5 py-1.5 text-[10.5px] tracking-[0.1em] text-[#57534E] uppercase transition-colors duration-200 hover:border-[#1C1917]/30 hover:text-[#1C1917]"
                  >
                    <span>Jump to Projects</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-4 hidden text-xs text-[#57534E] print:block">
              {ABOUT_ME_DATA.email} | {ABOUT_ME_DATA.secondaryEmail} |{' '}
              {ABOUT_ME_DATA.portfolioLabel} | {ABOUT_ME_DATA.calendlyUrl}
            </p>
          </div>

          {/* 3-Column Editorial Colophon Strip */}
          <div className="grid grid-cols-1 divide-y divide-[#1C1917]/10 border-t border-[#1C1917]/10 bg-[#EDE9E1]/45 md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="px-7 py-5">
              <span className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
                01 · Positioning
              </span>
              <p className="font-serif mt-1.5 text-[1.45rem] leading-snug font-normal text-[#1C1917]">
                “{ABOUT_ME_DATA.positioningNoteTitle}”
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                {ABOUT_ME_DATA.positioningNoteDetail}
              </p>
            </div>

            <div className="px-7 py-5">
              <span className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
                02 · Availability
              </span>
              <p className="font-serif mt-1.5 text-[1.45rem] leading-snug font-normal text-[#1C1917]">
                Flexible Engagements
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                {ABOUT_ME_DATA.availabilitySummary}
              </p>
            </div>

            <div className="px-7 py-5">
              <div className="flex items-center gap-1.5 text-[#78716C]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono-index text-[10px] tracking-[0.14em] uppercase">
                  03 · Timezones Experienced
                </span>
              </div>
              <p className="font-mono-index mt-2.5 text-[11px] leading-relaxed text-[#1C1917]">
                {ABOUT_ME_DATA.timezoneExperience.join(' · ')}
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. SCANNABLE "IN THIS ISSUE / EXPERIENCE" CV INDEX               */}
        {/* ================================================================ */}
        <section
          aria-label="Experience, Skills, and Certifications Index"
          className="print-card-flat museum-card mt-10 overflow-hidden"
        >
          {/* Tabbed Index Header */}
          <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1917]/10 bg-[#EDE9E1]/35 px-6 py-4 sm:px-8">
            <span className="font-mono-index text-[10px] tracking-[0.16em] text-[#57534E] uppercase">
              Experience &amp; Credentials
            </span>

            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#1C1917]/10 bg-[#EDE9E1]/80 p-1"
              role="tablist"
              aria-label="CV sections"
            >
              {[
                {
                  id: 'experience' as const,
                  label: `01 Experience (${ABOUT_ME_DATA.experience.length})`,
                },
                { id: 'skills' as const, label: '02 Skills & Stack' },
                {
                  id: 'credentials' as const,
                  label: `03 Education & Certs (${ABOUT_ME_DATA.certifications.length})`,
                },
              ].map((tab) => {
                const active = cvTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCvTab(tab.id)}
                    className={`font-mono-index cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.1em] uppercase transition-all duration-200 ${
                      active
                        ? 'bg-[#FAF8F5] font-medium text-[#1C1917] shadow-[0_1px_4px_rgba(28,25,23,0.08)]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 01: EXPERIENCE TIMELINE LEDGER (Also always included in Print CV) */}
          <div className={cvTab === 'experience' ? 'block p-6 sm:p-9' : 'hidden p-6 sm:p-9 print:block'}>
            <div className="divide-y divide-[#1C1917]/10 border-b border-[#1C1917]/10">
              {ABOUT_ME_DATA.experience.map((role, idx) => (
                <article
                  key={role.id}
                  className="grid grid-cols-1 gap-4 py-6 first:pt-0 lg:grid-cols-12 lg:gap-8"
                >
                  {/* Left Ledger Column: Index, Dates & Org */}
                  <div className="lg:col-span-4">
                    <p className="font-mono-index text-[10px] tracking-[0.14em] tabular-nums text-[#7C4A42] uppercase">
                      0{idx + 1} · {role.period}
                    </p>
                    <h2 className="font-serif mt-1.5 text-[1.75rem] leading-[1.12] font-medium text-[#1C1917]">
                      {role.organization}
                    </h2>
                    <p className="mt-1 font-mono-index text-[10.5px] tracking-[0.06em] text-[#3F5240] uppercase">
                      {role.role}
                    </p>
                    <p className="mt-0.5 font-mono-index text-[10px] text-[#78716C]">
                      {role.location}
                    </p>
                  </div>

                  {/* Right Ledger Column: Concise Highlights & Tools */}
                  <div className="lg:col-span-8">
                    <ul className="space-y-2 text-[14px] leading-[1.72] text-[#57534E]">
                      {role.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="font-mono-index mt-0.5 shrink-0 text-[11px] text-[#78716C]"
                          >
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {role.tools && role.tools.length > 0 && (
                      <p className="mt-3 font-mono-index text-[10.5px] tracking-[0.04em] text-[#78716C]">
                        {role.tools.join(' · ')}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Previous Projects Compact Strip */}
            <div className="mt-7">
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                Previous Projects &amp; Clients
              </p>
              <div className="mt-3.5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {ABOUT_ME_DATA.previousProjects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/35 px-5 py-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-[1.4rem] font-medium text-[#1C1917]">
                        {project.client}
                      </h3>
                      {project.category && (
                        <span className="font-mono-index text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
                          {project.category}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                      {project.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TAB 02: SKILLS & TOOL STACK */}
          <div
            className={
              cvTab === 'skills'
                ? 'block space-y-7 p-6 sm:p-9'
                : 'hidden space-y-7 p-6 sm:p-9 print:block'
            }
          >
            <div>
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                Core Capabilities
              </p>
              <p className="mt-3 font-serif text-[1.35rem] leading-[1.6] text-[#1C1917]">
                {ABOUT_ME_DATA.coreSkills.join('  ·  ')}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {ABOUT_ME_DATA.toolProficiencies.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/35 p-5"
                >
                  <p className="font-mono-index border-b border-[#1C1917]/10 pb-2 text-[10px] tracking-[0.14em] text-[#3F5240] uppercase">
                    {group.category}
                  </p>
                  <p className="mt-3 text-xs leading-[1.85] text-[#57534E]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* TAB 03: EDUCATION, CERTIFICATIONS & UPSKILLING */}
          <div
            className={
              cvTab === 'credentials'
                ? 'block space-y-8 p-6 sm:p-9'
                : 'hidden space-y-8 p-6 sm:p-9 print:block'
            }
          >
            {/* Education 3-Col Row */}
            <div>
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                Education
              </p>
              <div className="mt-3.5 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="flex flex-col justify-between rounded-[8px] border border-[#1C1917]/10 bg-[#D7E2E8]/28 p-5">
                  <div>
                    <p className="font-mono-index text-[9.5px] tracking-[0.12em] text-[#395261] uppercase">
                      01 · June 2026 – Present (Self-Paced)
                    </p>
                    <h3 className="font-serif mt-2 text-[1.4rem] leading-snug font-medium text-[#1C1917]">
                      MMDC (Mapúa Malayan Digital College)
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                      BSBA — AI for Business Strategy &amp; Operations
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSwitchSection('school')}
                    className="no-print font-mono-index mt-4 inline-flex cursor-pointer items-center gap-1 self-start text-[10px] tracking-[0.12em] text-[#395261] uppercase underline decoration-[#395261]/35 underline-offset-4 transition-colors hover:text-[#1C1917]"
                  >
                    <span>Open School Room</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                <div className="rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/35 p-5">
                  <p className="font-mono-index text-[9.5px] tracking-[0.12em] tabular-nums text-[#7C4A42] uppercase">
                    02 · 2019 – 2021
                  </p>
                  <h3 className="font-serif mt-2 text-[1.4rem] leading-snug font-medium text-[#1C1917]">
                    University of the Philippines Diliman
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                    BA Speech Comm (2021, opted out) · BS MBB (2019, shifted)
                  </p>
                </div>

                <div className="rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/35 p-5">
                  <p className="font-mono-index text-[9.5px] tracking-[0.12em] tabular-nums text-[#78716C] uppercase">
                    03 · 2017 – 2019
                  </p>
                  <h3 className="font-serif mt-2 text-[1.4rem] leading-snug font-medium text-[#1C1917]">
                    UP Rural High School
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                    SHS Diploma (2019) · JHS Diploma (2017)
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications Grid */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                  Certifications ({filteredCerts.length})
                </p>
                <div className="no-print inline-flex flex-wrap gap-1 rounded-full border border-[#1C1917]/10 bg-[#EDE9E1]/70 p-1">
                  {CERT_ISSUER_GROUPS.map((group) => {
                    const active = group === certFilter;
                    return (
                      <button
                        key={group}
                        type="button"
                        onClick={() => setCertFilter(group)}
                        className={`font-mono-index cursor-pointer rounded-full px-3 py-1 text-[9.5px] tracking-[0.1em] uppercase transition-colors ${
                          active
                            ? 'bg-[#FAF8F5] font-medium text-[#1C1917] shadow-[0_1px_3px_rgba(28,25,23,0.08)]'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {group}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCerts.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-[8px] border border-[#1C1917]/10 bg-[#FAF8F5] px-4 py-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono-index text-[9.5px] tracking-[0.1em] uppercase">
                      <span className="text-[#395261]">{cert.issuer}</span>
                      {cert.dateLabel && (
                        <span className="tabular-nums text-[#78716C]">{cert.dateLabel}</span>
                      )}
                    </div>
                    <p className="font-serif mt-1.5 text-[1.2rem] leading-snug font-medium text-[#1C1917]">
                      {cert.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Completed Upskilling */}
            <div>
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                Completed Upskilling ({ABOUT_ME_DATA.completedUpskilling.length})
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ABOUT_ME_DATA.completedUpskilling.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/30 px-4 py-3"
                  >
                    <span className="font-mono-index text-[9.5px] tracking-[0.12em] text-[#7C4A42] uppercase">
                      0{idx + 1} · {item.provider}
                    </span>
                    <p className="mt-1 text-xs font-medium text-[#1C1917]">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. SELECTED PORTFOLIO PROJECTS (CURATED ARCHIVE GRID)            */}
        {/* ================================================================ */}
        <section
          ref={portfolioSectionRef}
          aria-label="Selected Portfolio Case Studies"
          className="no-print mt-16"
        >
          <div className="flex flex-col justify-between gap-5 border-b border-[#1C1917]/12 pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                Selected Portfolio · {filteredStudies.length} Case Studies · Click any plate to inspect
              </p>
              <h2 className="font-serif mt-2 text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
                Proof, Systems &amp;{' '}
                <em className="italic text-[#7C4A42]">Selected Work</em>
              </h2>
            </div>

            {/* Clean Segmented Discipline Filter Bar */}
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#1C1917]/12 bg-[#FAF8F5] p-1 shadow-[0_2px_10px_rgba(28,25,23,0.03)]"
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
                    className={`font-mono-index cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] tracking-[0.1em] uppercase transition-colors duration-200 ${
                      selected
                        ? 'bg-[#1C1917] font-medium text-[#FAF8F5]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Uniform 3-Column Editorial Contact Sheet */}
          <div
            key={activeTag}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredStudies.map((study, idx) => {
              const indexNum = String(idx + 1).padStart(2, '0');
              const palette = CATALOG_SWATCHES[idx % CATALOG_SWATCHES.length];
              const plateCount = study.artifactsGallery.filter((a) => Boolean(a.image)).length;

              return (
                <article
                  key={study.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleOpenStudy(study.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleOpenStudy(study.id);
                    }
                  }}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className="animate-card-settle museum-card-interactive group flex h-full cursor-pointer flex-col overflow-hidden text-left focus:outline-none"
                >
                  {/* Top Unboxed Archival Index Strip */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#1C1917]/10 px-5 py-3 font-mono-index text-[10px] tracking-[0.12em] uppercase">
                    <span className="flex min-w-0 items-center gap-2 truncate">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: palette.swatch }}
                      />
                      <span className="tabular-nums text-[#78716C]">{indexNum}</span>
                      <span aria-hidden="true" className="text-[#1C1917]/25">
                        ·
                      </span>
                      <span className="truncate text-[#1C1917]">{study.client}</span>
                    </span>
                    <span className="shrink-0 tabular-nums text-[#78716C]">
                      {plateCount > 1 ? `${plateCount} plates` : study.year.split('–')[0].trim()}
                    </span>
                  </div>

                  {/* Standardized aspect-[16/10] Matted Cover Container */}
                  <div className="border-b border-[#1C1917]/10 bg-[#EDE9E1]/50 p-3.5">
                    {study.image ? (
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#1C1917]/10 bg-[#FAF8F5]">
                        <ExhibitImage
                          src={study.image}
                          alt={study.imageAlt}
                          title={study.client}
                          caption={study.accession}
                          subtitle={study.role}
                          variant="artifact"
                          fit="contain"
                          loading="lazy"
                          className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-[6px] border border-[#1C1917]/12 bg-[#1C1917] p-5 text-[#FAF8F5]">
                        <span className="font-mono-index text-[9.5px] tracking-[0.14em] text-[#E8D6D1] uppercase">
                          {study.accession} · Outcome Dossier
                        </span>
                        <p className="font-serif line-clamp-3 text-[1.25rem] leading-snug font-normal text-[#FAF8F5]">
                          {study.impactSummary}
                        </p>
                        <span className="font-mono-index truncate text-[9.5px] tracking-[0.08em] text-[#EDE9E1]/70 uppercase">
                          {study.tools.slice(0, 3).join(' · ')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Lightweight Editorial Card Footer */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-serif line-clamp-2 text-[1.5rem] leading-[1.15] font-medium tracking-[-0.01em] text-[#1C1917] transition-opacity group-hover:opacity-75">
                        {study.title}
                      </h3>
                      <p className="font-mono-index mt-2 truncate text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
                        {study.role} · {study.tags[0]}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#1C1917]/10 pt-3.5 font-mono-index text-[10px] tracking-[0.12em] uppercase">
                      <span className="tabular-nums text-[#78716C]">{study.year}</span>
                      <span className="inline-flex items-center gap-1 text-[#1C1917] transition-opacity group-hover:opacity-75">
                        <span>Inspect</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Cross-Link Editorial Insert: Interactive Microsites / Tiny Internet Gifts */}
        <section
          aria-label="Interactive Microsites — Tiny Internet Gifts"
          className="no-print mt-14 rounded-[12px] border border-[#1C1917]/12 bg-[#E8D6D1]/30 p-3 sm:p-4"
        >
          <div className="flex flex-col justify-between gap-6 rounded-[8px] border border-[#1C1917]/10 bg-[#FAF8F5] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#7C4A42] uppercase">
                Interactive Microsites · Studio · PH ↔ FI
              </p>

              <h2 className="font-serif mt-2 text-3xl leading-[1.08] font-normal tracking-[-0.015em] text-[#1C1917] sm:text-4xl">
                Tiny Internet Gifts
              </h2>
              <p className="mt-2.5 max-w-[56ch] text-sm leading-[1.78] text-[#57534E]">
                A boutique digital studio creating custom mini-websites, dual-timezone postcards,
                scratch-off countdowns, and blocky kid-friendly reveals—born from a long-distance
                relationship across Manila and Helsinki and built for partners, kids, and holidays
                worldwide.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
              <a
                href={TINY_INTERNET_GIFTS_URL}
                target="_blank"
                rel="noreferrer"
                className="font-mono-index inline-flex items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2.5 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity duration-200 hover:opacity-88"
              >
                <span>Visit Tiny Internet Gifts</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={TINY_INTERNET_GIFTS_INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-3.5 py-1.5 text-[10px] tracking-[0.08em] text-[#57534E] uppercase transition-colors hover:border-[#1C1917]/32 hover:text-[#1C1917]"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{TINY_INTERNET_GIFTS_HANDLE}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.history.replaceState(null, '', '#/sidequests/tiny-internet-gifts');
                    }
                    onSwitchSection('sidequests');
                  }}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#EDE9E1]/70 px-3.5 py-1.5 text-[10px] tracking-[0.1em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32"
                >
                  <span>In Sidequests</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Booklet Footer: Next Room → School */}
        <NextRoomFooter currentSection="my-work" onSwitchSection={onSwitchSection} />
      </div>

      {/* Single-Screen Two-Column Case Study Spread Modal + Full-Screen Lightbox */}
      {activeModalStudy && (
        <CaseStudySpreadModal
          study={activeModalStudy}
          index={modalIdx}
          total={filteredStudies.length}
          prevStudyTitle={prevStudy?.client}
          nextStudyTitle={nextStudy?.client}
          onStepProject={handleStepProject}
          onClose={handleCloseModal}
          lightboxOpen={lightboxOpen}
          onLightboxOpenChange={setLightboxOpen}
        />
      )}
    </FullPageShell>
  );
}
