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
import { SquiggleAccent } from '../SquiggleAccent';
import { CaseStudySpreadModal } from './MyWorkModals';

interface MyWorkViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

type CvTabId = 'experience' | 'skills' | 'credentials';

const RISO_CARD_ACCENTS = ['#2D3A8C', '#C81D25', '#E02B7A'] as const;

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
    const nextTop = scroller.scrollTop + (targetRect.top - scrollerRect.top) - 76;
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
      <div className="mx-auto max-w-[1260px] overflow-x-clip px-4 pt-20 pb-20 sm:px-8 sm:pt-24">
        {/* Top Running Masthead Rule */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-2.5 font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#111111] uppercase">
          <span>ISSUE 01 · 02 / MY WORK &amp; CURRICULUM VITAE</span>
          <span className="text-[#2D3A8C]">{ABOUT_ME_DATA.location}</span>
        </div>

        {/* ================================================================ */}
        {/* 1. CV MASTHEAD & DOWNLOADABLE RESUME HEADER                      */}
        {/* ================================================================ */}
        <section
          aria-label="Curriculum Vitae & Professional Overview"
          className="print-card-flat overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[6px_6px_0_#111111]"
        >
          <div className="p-6 sm:p-9 lg:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="font-mono-index text-[10.5px] font-bold tracking-[0.12em] text-[#2D3A8C] uppercase">
                  IN THIS ISSUE / EXPERIENCE, CV &amp; CLIENT ARCHIVE
                </p>

                <div className="relative mt-2.5 inline-block">
                  <h1 className="font-serif text-5xl leading-[0.94] tracking-[-0.04em] text-[#111111] sm:text-6xl lg:text-[4.25rem]">
                    {ABOUT_ME_DATA.fullName}{' '}
                    <span className="block text-2xl tracking-[-0.02em] text-[#42403C] sm:inline sm:text-3xl">
                      ({ABOUT_ME_DATA.legalName})
                    </span>
                  </h1>
                  <SquiggleAccent
                    variant="underline"
                    color="#2D3A8C"
                    className="no-print mt-1 h-3 w-40"
                  />
                </div>

                <p className="mt-3 font-mono-index text-xs font-medium tracking-[0.04em] text-[#C81D25] uppercase">
                  {ABOUT_ME_DATA.positioning}
                </p>

                <p className="mt-3.5 max-w-[58ch] text-sm leading-[1.76] text-[#111111]/90">
                  {ABOUT_ME_DATA.bio}
                </p>
              </div>

              {/* Primary Recruiter / Client Actions */}
              <div className="no-print flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadCv}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#C81D25] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#C81D25]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV</span>
                  </button>

                  <a
                    href={ABOUT_ME_DATA.calendlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-index inline-flex items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-2.5 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#2D3A8C] hover:border-[#2D3A8C] hover:text-[#FFFFFF]"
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
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-3 py-1.5 text-[10.5px] font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#2D3A8C]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#C81D25]" aria-hidden="true" />
                    )}
                    <span>{copiedEmail ? 'copied ✓' : ABOUT_ME_DATA.email}</span>
                  </button>

                  <button
                    type="button"
                    onClick={scrollToPortfolio}
                    className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#2D3A8C] bg-[#FFFFFF] px-3 py-1.5 text-[10.5px] font-medium text-[#2D3A8C] uppercase transition-colors hover:bg-[#2D3A8C] hover:text-[#FFFFFF]"
                  >
                    <span>Jump to Projects</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-4 hidden text-xs text-[#42403C] print:block">
              {ABOUT_ME_DATA.email} | {ABOUT_ME_DATA.secondaryEmail} |{' '}
              {ABOUT_ME_DATA.portfolioLabel} | {ABOUT_ME_DATA.calendlyUrl}
            </p>
          </div>

          {/* 3-Column Editorial Colophon Strip */}
          <div className="grid grid-cols-1 divide-y-[1.5px] divide-[#111111] border-t-[1.5px] border-[#111111] bg-[#F6F4EF] md:grid-cols-3 md:divide-x-[1.5px] md:divide-y-0">
            <div className="px-6 py-4">
              <span className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#C81D25] uppercase">
                01 / Positioning
              </span>
              <p className="mt-1 font-serif text-xl leading-snug text-[#111111]">
                “{ABOUT_ME_DATA.positioningNoteTitle}”
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#42403C]">
                {ABOUT_ME_DATA.positioningNoteDetail}
              </p>
            </div>

            <div className="px-6 py-4">
              <span className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#2D3A8C] uppercase">
                02 / Availability
              </span>
              <p className="mt-1 font-serif text-xl leading-snug text-[#111111]">
                Flexible Engagements
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#42403C]">
                {ABOUT_ME_DATA.availabilitySummary}
              </p>
            </div>

            <div className="px-6 py-4">
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#E02B7A]" aria-hidden="true" />
                <span className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#111111] uppercase">
                  03 / Timezones Experienced
                </span>
              </div>
              <p className="font-mono-index mt-2 text-[11px] leading-relaxed font-medium text-[#111111]">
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
          className="print-card-flat mt-8 overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[5px_5px_0_#111111]"
        >
          {/* Tabbed Index Header */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-[#111111] bg-[#F6F4EF] px-5 py-3 sm:px-7">
            <span className="font-mono-index text-[10.5px] font-bold tracking-[0.14em] text-[#111111] uppercase">
              IN THIS ISSUE / EXPERIENCE &amp; CREDENTIALS
            </span>

            <div
              className="flex flex-wrap items-center gap-1.5"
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
                    className={`font-mono-index cursor-pointer rounded-[2px] border-[1.5px] border-[#111111] px-3 py-1 text-[10px] font-medium tracking-[0.06em] uppercase transition-all ${
                      active
                        ? 'bg-[#111111] text-[#FFFFFF] shadow-[2px_2px_0_#2D3A8C]'
                        : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F6F4EF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 01: EXPERIENCE TIMELINE LEDGER (Also always included in Print CV) */}
          <div className={cvTab === 'experience' ? 'block p-5 sm:p-7' : 'hidden p-5 sm:p-7 print:block'}>
            <div className="divide-y divide-[#111111]/15 border-b border-[#111111]/15">
              {ABOUT_ME_DATA.experience.map((role, idx) => (
                <article
                  key={role.id}
                  className="grid grid-cols-1 gap-3 py-4 first:pt-0 lg:grid-cols-12 lg:gap-6"
                >
                  {/* Left Ledger Column: Index, Dates & Org */}
                  <div className="lg:col-span-4">
                    <div className="flex flex-wrap items-center gap-x-2 font-mono-index text-[10px] tracking-[0.08em] uppercase">
                      <span className="font-bold tabular-nums text-[#C81D25]">
                        0{idx + 1} · {role.period}
                      </span>
                    </div>
                    <h2 className="mt-1 font-serif text-2xl leading-[1.06] tracking-[-0.025em] text-[#111111]">
                      {role.organization}
                    </h2>
                    <p className="mt-0.5 font-mono-index text-[10.5px] font-medium text-[#2D3A8C] uppercase">
                      {role.role}
                    </p>
                    <p className="mt-0.5 font-mono-index text-[10px] text-[#42403C]">
                      {role.location}
                    </p>
                  </div>

                  {/* Right Ledger Column: Concise Highlights & Tools */}
                  <div className="lg:col-span-8">
                    <ul className="space-y-1.5 text-[13px] leading-[1.65] text-[#111111]/90">
                      {role.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="font-mono-index mt-0.5 shrink-0 text-[10.5px] font-bold text-[#C81D25]"
                          >
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {role.tools && role.tools.length > 0 && (
                      <p className="mt-2 font-mono-index text-[10px] tracking-[0.04em] text-[#42403C]">
                        {role.tools.join(' · ')}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Previous Projects Compact Strip */}
            <div className="mt-5">
              <p className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#E02B7A] uppercase">
                Previous Projects &amp; Clients
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                {ABOUT_ME_DATA.previousProjects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-4 py-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl text-[#111111]">{project.client}</h3>
                      {project.category && (
                        <span className="font-mono-index text-[10px] text-[#42403C] uppercase">
                          {project.category}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#42403C]">{project.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TAB 02: SKILLS & TOOL STACK */}
          <div
            className={
              cvTab === 'skills'
                ? 'block space-y-5 p-5 sm:p-7'
                : 'hidden space-y-5 p-5 sm:p-7 print:block'
            }
          >
            <div>
              <p className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#C81D25] uppercase">
                Core Skills
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ABOUT_ME_DATA.coreSkills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono-index rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-3 py-1.5 text-[11px] font-medium text-[#111111]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {ABOUT_ME_DATA.toolProficiencies.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[2px] border border-[#111111] bg-[#F6F4EF] p-4"
                >
                  <p className="font-mono-index border-b border-[#111111]/20 pb-1.5 text-[10px] font-bold tracking-[0.1em] text-[#2D3A8C] uppercase">
                    {group.category}
                  </p>
                  <p className="mt-2.5 text-xs leading-[1.8] text-[#42403C]">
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
                ? 'block space-y-6 p-5 sm:p-7'
                : 'hidden space-y-6 p-5 sm:p-7 print:block'
            }
          >
            {/* Education 3-Col Row */}
            <div>
              <p className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#2D3A8C] uppercase">
                Education
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3.5 md:grid-cols-3">
                <div className="flex flex-col justify-between rounded-[2px] border border-[#111111] bg-[#F6F4EF] p-4">
                  <div>
                    <p className="font-mono-index text-[9.5px] font-bold text-[#2D3A8C] uppercase">
                      01 · JUNE 2026 – PRESENT (SELF-PACED)
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl leading-snug text-[#111111]">
                      MMDC (Mapúa Malayan Digital College)
                    </h3>
                    <p className="mt-1 text-xs text-[#42403C]">
                      BSBA — AI for Business Strategy &amp; Operations
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSwitchSection('school')}
                    className="no-print font-mono-index mt-3 inline-flex cursor-pointer items-center gap-1 self-start text-[10px] font-medium text-[#2D3A8C] uppercase underline decoration-[#2D3A8C]/40 underline-offset-4 hover:text-[#111111]"
                  >
                    <span>Open School Room</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                <div className="rounded-[2px] border border-[#111111] bg-[#F6F4EF] p-4">
                  <p className="font-mono-index text-[9.5px] font-bold tabular-nums text-[#C81D25] uppercase">
                    02 · 2019 – 2021
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl leading-snug text-[#111111]">
                    University of the Philippines Diliman
                  </h3>
                  <p className="mt-1 text-xs text-[#42403C]">
                    BA Speech Comm (2021, opted out) · BS MBB (2019, shifted)
                  </p>
                </div>

                <div className="rounded-[2px] border border-[#111111] bg-[#F6F4EF] p-4">
                  <p className="font-mono-index text-[9.5px] font-bold tabular-nums text-[#42403C] uppercase">
                    03 · 2017 – 2019
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl leading-snug text-[#111111]">
                    UP Rural High School
                  </h3>
                  <p className="mt-1 text-xs text-[#42403C]">
                    SHS Diploma (2019) · JHS Diploma (2017)
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications Grid */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#C81D25] uppercase">
                  Certifications ({filteredCerts.length})
                </p>
                <div className="no-print flex flex-wrap gap-1.5">
                  {CERT_ISSUER_GROUPS.map((group) => {
                    const active = group === certFilter;
                    return (
                      <button
                        key={group}
                        type="button"
                        onClick={() => setCertFilter(group)}
                        className={`font-mono-index cursor-pointer rounded-[2px] border border-[#111111] px-2.5 py-1 text-[9.5px] font-medium uppercase transition-colors ${
                          active
                            ? 'bg-[#111111] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F6F4EF]'
                        }`}
                      >
                        {group}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCerts.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-3.5 py-3"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono-index text-[9.5px] uppercase">
                      <span className="font-bold text-[#2D3A8C]">{cert.issuer}</span>
                      {cert.dateLabel && (
                        <span className="tabular-nums text-[#42403C]">{cert.dateLabel}</span>
                      )}
                    </div>
                    <p className="mt-1 font-serif text-lg leading-snug text-[#111111]">
                      {cert.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Completed Upskilling */}
            <div>
              <p className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#111111] uppercase">
                Completed Upskilling ({ABOUT_ME_DATA.completedUpskilling.length})
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {ABOUT_ME_DATA.completedUpskilling.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-[2px] border border-[#111111]/60 bg-[#FFFFFF] px-3.5 py-2.5"
                  >
                    <span className="font-mono-index text-[9.5px] font-bold text-[#2D3A8C] uppercase">
                      0{idx + 1} · {item.provider}
                    </span>
                    <p className="mt-0.5 text-xs font-medium text-[#111111]">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. SELECTED PORTFOLIO PROJECTS (UNIFORM LIGHTWEIGHT GRID)        */}
        {/* ================================================================ */}
        <section
          ref={portfolioSectionRef}
          aria-label="Selected Portfolio Case Studies"
          className="no-print mt-14"
        >
          <div className="flex flex-col justify-between gap-4 border-b-[1.5px] border-[#111111] pb-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-index text-[10.5px] font-bold tracking-[0.14em] text-[#2D3A8C] uppercase">
                [ 02.2 · SELECTED PORTFOLIO · {filteredStudies.length} CASE STUDIES ]
              </p>
              <h2 className="mt-1.5 font-serif text-4xl leading-[0.96] tracking-[-0.035em] text-[#111111] sm:text-5xl">
                Proof, Systems &amp; <em className="italic text-[#2D3A8C]">Selected Work</em>
              </h2>
            </div>

            {/* Crisp Discipline Filter Tabs */}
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
                    className={`font-mono-index cursor-pointer rounded-[2px] border-[1.5px] border-[#111111] px-3 py-1.5 text-[10px] font-medium tracking-[0.06em] uppercase transition-all ${
                      selected
                        ? 'bg-[#111111] text-[#FFFFFF] shadow-[2px_2px_0_#2D3A8C]'
                        : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F6F4EF]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Uniform 3-Column / 2-Column Lightweight Contact-Sheet Grid (Zero Jagged Heights) */}
          <div
            key={activeTag}
            className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredStudies.map((study, idx) => {
              const indexNum = String(idx + 1).padStart(2, '0');
              const accent = RISO_CARD_ACCENTS[idx % RISO_CARD_ACCENTS.length];
              const plateCount = study.artifactsGallery.filter((a) => Boolean(a.image)).length;

              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => handleOpenStudy(study.id)}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className="animate-card-settle group flex h-full cursor-pointer flex-col overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] text-left shadow-[4px_4px_0_#111111] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#2D3A8C] focus:outline-none"
                >
                  {/* Top Crisp Index Strip */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#111111] bg-[#F6F4EF] px-4 py-2 font-mono-index text-[10px] uppercase">
                    <span className="font-bold tabular-nums" style={{ color: accent }}>
                      {indexNum} · {study.client}
                    </span>
                    <span className="shrink-0 tabular-nums text-[#42403C]">
                      {plateCount > 1 ? `${plateCount} PLATES` : study.year.split('–')[0].trim()}
                    </span>
                  </div>

                  {/* Standardized aspect-[16/10] Cover Container */}
                  <div className="border-b border-[#111111] bg-[#F6F4EF] p-3">
                    {study.image ? (
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#111111]/25 bg-[#FFFFFF]">
                        <ExhibitImage
                          src={study.image}
                          alt={study.imageAlt}
                          title={study.client}
                          caption={study.accession}
                          subtitle={study.role}
                          variant="artifact"
                          fit="contain"
                          loading="lazy"
                          className="transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-[2px] border border-[#111111] bg-[#111111] p-4 text-[#F6F4EF]">
                        <span className="font-mono-index text-[9.5px] font-bold tracking-[0.12em] text-[#E02B7A] uppercase">
                          {study.accession} · OUTCOME DOSSIER
                        </span>
                        <p className="line-clamp-3 font-serif text-lg leading-snug text-[#FFFFFF]">
                          {study.impactSummary}
                        </p>
                        <span className="font-mono-index truncate text-[9.5px] text-[#F6F4EF]/65 uppercase">
                          {study.tools.slice(0, 3).join(' · ')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Lightweight Card Footer: Title, 1-line Role/Category, Quiet "open ↗" */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <h3 className="line-clamp-2 font-serif text-[1.45rem] leading-[1.08] tracking-[-0.025em] text-[#111111] transition-colors group-hover:text-[#2D3A8C]">
                        {study.title}
                      </h3>
                      <p className="font-mono-index mt-2 truncate text-[10.5px] text-[#42403C] uppercase">
                        {study.role} · {study.tags[0]}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#111111]/15 pt-3 font-mono-index text-[10px] uppercase">
                      <span className="tabular-nums text-[#42403C]">{study.year}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#111111] transition-colors group-hover:text-[#2D3A8C]">
                        <span>open</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Cross-Link Zine Poster Insert: Interactive Microsites / Tiny Internet Gifts */}
        <section
          aria-label="Interactive Microsites — Tiny Internet Gifts"
          className="no-print riso-halftone-magenta mt-12 rounded-[2px] border-[1.5px] border-[#111111] p-3 shadow-[6px_6px_0_#111111] sm:p-4"
        >
          <div className="flex flex-col justify-between gap-5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-5 sm:p-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-index text-[10px] font-bold tracking-[0.12em] uppercase">
                <span className="text-[#E02B7A]">INTERACTIVE MICROSITES · STUDIO</span>
                <span aria-hidden="true" className="text-[#111111]/30">
                  /
                </span>
                <span className="text-[#2D3A8C]">PH ↔ FI</span>
              </div>

              <h2 className="mt-2 font-serif text-3xl leading-[0.98] tracking-[-0.03em] text-[#111111] sm:text-4xl">
                Tiny Internet Gifts
              </h2>
              <p className="mt-2 max-w-[52ch] text-sm leading-[1.72] text-[#42403C]">
                A boutique digital studio creating custom mini-websites, dual-timezone postcards,
                scratch-off countdowns, and blocky kid-friendly reveals—born from a long-distance
                relationship across Manila and Helsinki and built for partners, kids, and holidays
                worldwide.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-col lg:items-end">
              <a
                href={TINY_INTERNET_GIFTS_URL}
                target="_blank"
                rel="noreferrer"
                className="font-mono-index inline-flex items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#E02B7A] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E02B7A]"
              >
                <span>Visit Tiny Internet Gifts</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={TINY_INTERNET_GIFTS_INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-3 py-1.5 text-[10px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#E02B7A] hover:text-[#FFFFFF]"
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
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3 py-1.5 text-[10px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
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
