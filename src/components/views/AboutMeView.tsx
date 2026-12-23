import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  Globe,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  ABOUT_ME_DATA,
  CERT_ISSUER_GROUPS,
  getActivePortraitImage,
  type CertIssuerGroupFilter,
  type CertificationItem,
  type SectionId,
} from '../../data/exhibitionData';
import { prefersReducedMotion } from '../../three/webglUtils';
import { ExhibitImage } from '../ExhibitImage';
import { FullPageShell } from '../FullPageShell';
import { SquiggleAccent } from '../SquiggleAccent';

interface AboutMeViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

const CV_ANCHORS = [
  { id: 'cv-overview', label: 'Overview' },
  { id: 'cv-experience', label: 'Experience' },
  { id: 'cv-projects', label: 'Projects' },
  { id: 'cv-education', label: 'Education' },
  { id: 'cv-certifications', label: 'Certifications' },
  { id: 'cv-skills', label: 'Skills & Stack' },
] as const;

type CvAnchorId = (typeof CV_ANCHORS)[number]['id'];

export function AboutMeView({ onBackToRoom, onSwitchSection, isExiting }: AboutMeViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const [activeAnchor, setActiveAnchor] = useState<CvAnchorId>('cv-overview');
  const [timelineProgress, setTimelineProgress] = useState<number>(() =>
    prefersReducedMotion() ? 1 : 0.14,
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const portraitSrc = useMemo(() => getActivePortraitImage(), []);

  const [groupFilter, setGroupFilter] = useState<CertIssuerGroupFilter>('All');
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(null);

  const filteredCerts = useMemo(() => {
    if (groupFilter === 'All') return ABOUT_ME_DATA.certifications;
    return ABOUT_ME_DATA.certifications.filter((cert) => cert.issuerGroup === groupFilter);
  }, [groupFilter]);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;

      if (reduced) {
        setTimelineProgress(1);
      } else if (timelineRef.current) {
        const scrollerRect = scroller.getBoundingClientRect();
        const tlRect = timelineRef.current.getBoundingClientRect();
        const triggerY = scrollerRect.top + scrollerRect.height * 0.52;
        const raw = (triggerY - tlRect.top) / Math.max(1, tlRect.height);
        const clamped = Math.max(0.08, Math.min(1, raw));
        setTimelineProgress(clamped);
      }

      const scrollerRect = scroller.getBoundingClientRect();
      const probeY = scrollerRect.top + 200;
      let current: CvAnchorId = 'cv-overview';
      for (const anchor of CV_ANCHORS) {
        const el = scroller.querySelector<HTMLElement>(`#${anchor.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY) {
            current = anchor.id;
          }
        }
      }
      setActiveAnchor(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!lightboxCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        setLightboxCert(null);
      } else if (e.key === 'ArrowRight') {
        stepLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        stepLightbox(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  });

  const scrollToAnchor = (id: CvAnchorId) => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    const target = scroller.querySelector<HTMLElement>(`#${id}`);
    if (!target) return;
    const scrollerRect = scroller.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const nextTop = scroller.scrollTop + (targetRect.top - scrollerRect.top) - 138;
    scroller.scrollTo({
      top: Math.max(0, nextTop),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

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

  const certsWithImages = useMemo(
    () => filteredCerts.filter((cert) => Boolean(cert.image)),
    [filteredCerts],
  );

  const stepLightbox = (delta: -1 | 1) => {
    if (!lightboxCert || certsWithImages.length <= 1) return;
    const idx = certsWithImages.findIndex((c) => c.id === lightboxCert.id);
    const nextIdx =
      (Math.max(0, idx) + delta + certsWithImages.length) % certsWithImages.length;
    setLightboxCert(certsWithImages[nextIdx]);
  };

  const totalRoles = ABOUT_ME_DATA.experience.length;

  return (
    <FullPageShell
      sectionId="about-me"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
      scrollContainerRef={scrollRef}
    >
      <div className="mx-auto max-w-[1220px] px-4 pt-20 pb-24 sm:px-8 sm:pt-24">
        {/* Printed Running Issue Strip */}
        <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-2.5 font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#111111] uppercase">
          <span>ISSUE 01 · 01 / ABOUT ME &amp; CURRICULUM VITAE</span>
          <span className="text-[#C81D25]">{ABOUT_ME_DATA.location}</span>
        </div>

        {/* Sticky Zine Section Index Strip */}
        <div className="no-print sticky top-[62px] z-30 mb-8 flex justify-center sm:top-[68px]">
          <div className="page-scroll flex max-w-full items-center gap-1 overflow-x-auto rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] p-1 shadow-[3px_3px_0_#111111]">
            {CV_ANCHORS.map((anchor) => {
              const active = activeAnchor === anchor.id;
              return (
                <button
                  key={anchor.id}
                  type="button"
                  onClick={() => scrollToAnchor(anchor.id)}
                  className={`font-mono-index cursor-pointer rounded-[2px] px-3 py-1.5 text-[10.5px] font-medium tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#111111] text-[#FFFFFF]'
                      : 'text-[#42403C] hover:bg-[#FFFFFF] hover:text-[#111111]'
                  }`}
                >
                  {anchor.label}
                </button>
              );
            })}

            <span
              className="mx-1 hidden h-4 w-[1.5px] bg-[#111111]/25 sm:inline-block"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={handleDownloadCv}
              className="font-mono-index hidden cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#C81D25] bg-[#C81D25] px-3 py-1.5 text-[10.5px] font-medium tracking-[0.06em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#111111] hover:border-[#111111] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          </div>
        </div>

        {/* ================================================================ */}
        {/* 1. HEADER & BIO SPREAD                                           */}
        {/* ================================================================ */}
        <section
          id="cv-overview"
          className="print-card-flat relative overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[6px_6px_0_#111111]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Portrait Plate over Risograph Halftone Strip */}
            <div className="riso-halftone-ink flex items-center justify-center border-b-[1.5px] border-[#111111] p-6 sm:p-8 lg:col-span-4 lg:border-r-[1.5px] lg:border-b-0">
              <figure className="relative w-full max-w-[285px]">
                <div className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-2 shadow-[4px_4px_0_#C81D25]">
                  <div className="aspect-[4/5] overflow-hidden border border-[#111111] bg-[#FFFFFF]">
                    <ExhibitImage
                      src={portraitSrc}
                      alt="Portrait of Faye Bautista"
                      title="Faye Bautista"
                      caption="Plate 01"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center justify-between font-mono-index text-[9.5px] font-medium tracking-[0.1em] text-[#111111] uppercase">
                    <span>PLATE 01 · PORTRAIT</span>
                    <span className="text-[#C81D25]">PH / REMOTE</span>
                  </figcaption>
                </div>
              </figure>
            </div>

            {/* Editorial Masthead Bio Column */}
            <div className="p-6 sm:p-10 lg:col-span-8 lg:p-11">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-index text-[10.5px] tracking-[0.1em] uppercase">
                <span className="font-bold text-[#C81D25]">[ 01 · ABOUT ME / CV ]</span>
                <span aria-hidden="true" className="text-[#111111]/35">
                  /
                </span>
                <span className="text-[#42403C]">{ABOUT_ME_DATA.location}</span>
              </div>

              <div className="relative mt-4 inline-block">
                <h1 className="font-serif text-5xl leading-[0.94] tracking-[-0.04em] text-[#111111] sm:text-6xl lg:text-[4.6rem]">
                  {ABOUT_ME_DATA.fullName}{' '}
                  <span className="block text-2xl tracking-[-0.02em] text-[#42403C] sm:inline sm:text-3xl">
                    ({ABOUT_ME_DATA.legalName})
                  </span>
                </h1>
                <SquiggleAccent
                  variant="loop"
                  color="#C81D25"
                  className="no-print -mt-1.5 -ml-2 h-8 w-36 sm:h-9 sm:w-44"
                />
              </div>

              <p className="mt-3 font-mono-index text-xs font-medium tracking-[0.04em] text-[#C81D25] uppercase">
                {ABOUT_ME_DATA.positioning}
              </p>

              <p className="editorial-dropcap mt-5 max-w-[52ch] text-[15px] leading-[1.82] text-[#111111]/90">
                {ABOUT_ME_DATA.bio}
              </p>

              {/* Verified Contact & Actions Row */}
              <div className="no-print mt-7 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadCv}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#C81D25] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#C81D25] whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('primary-email', ABOUT_ME_DATA.email)}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-3.5 py-2.5 text-[11px] font-medium text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'primary-email' ? (
                    <Check className="h-3.5 w-3.5 text-[#2D3A8C]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#C81D25]" aria-hidden="true" />
                  )}
                  <span>
                    {copiedKey === 'primary-email' ? 'Copied' : ABOUT_ME_DATA.email}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('secondary-email', ABOUT_ME_DATA.secondaryEmail)}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#111111]/60 bg-[#FFFFFF] px-3.5 py-2.5 text-[11px] font-medium text-[#42403C] transition-colors hover:border-[#111111] hover:bg-[#F6F4EF] hover:text-[#111111] whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'secondary-email' ? (
                    <Check className="h-3.5 w-3.5 text-[#2D3A8C]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedKey === 'secondary-email' ? 'Copied' : ABOUT_ME_DATA.secondaryEmail}
                  </span>
                </button>

                <a
                  href={ABOUT_ME_DATA.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#2D3A8C] bg-[#FFFFFF] px-3.5 py-2.5 text-[11px] font-medium text-[#2D3A8C] transition-colors hover:bg-[#2D3A8C] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ABOUT_ME_DATA.portfolioLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={ABOUT_ME_DATA.calendlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#E02B7A] bg-[#FFFFFF] px-3.5 py-2.5 text-[11px] font-medium text-[#E02B7A] uppercase transition-colors hover:bg-[#E02B7A] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>30-min Call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 hidden text-xs text-[#42403C] print:block">
                {ABOUT_ME_DATA.email} | {ABOUT_ME_DATA.secondaryEmail} |{' '}
                {ABOUT_ME_DATA.portfolioLabel} | {ABOUT_ME_DATA.calendlyUrl}
              </p>
            </div>
          </div>

          {/* 3-Column Editorial Colophon Strip */}
          <div className="grid grid-cols-1 divide-y-[1.5px] divide-[#111111] border-t-[1.5px] border-[#111111] bg-[#F6F4EF] md:grid-cols-3 md:divide-x-[1.5px] md:divide-y-0">
            <div className="p-6">
              <span className="museum-caption text-[#C81D25]">01 / Positioning Note</span>
              <p className="mt-2 font-serif text-2xl leading-[1.06] tracking-[-0.025em] text-[#111111]">
                “{ABOUT_ME_DATA.positioningNoteTitle}”
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#42403C]">
                {ABOUT_ME_DATA.positioningNoteDetail}
              </p>
            </div>

            <div className="p-6">
              <span className="museum-caption text-[#2D3A8C]">02 / Availability</span>
              <p className="mt-2 font-serif text-2xl leading-[1.06] tracking-[-0.025em] text-[#111111]">
                Flexible Engagements
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#42403C]">
                {ABOUT_ME_DATA.availabilitySummary}
              </p>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-1.5 text-[#111111]">
                <Clock className="h-3.5 w-3.5 text-[#E02B7A]" aria-hidden="true" />
                <span className="museum-caption">03 / Timezones Experienced</span>
              </div>
              <ul className="mt-3 space-y-1.5 font-mono-index text-[11px] font-medium text-[#111111]">
                {ABOUT_ME_DATA.timezoneExperience.map((tz) => (
                  <li key={tz} className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-[#E02B7A]">
                      —
                    </span>
                    <span>{tz}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. WORK EXPERIENCE (CRISP EDITORIAL TIMELINE)                    */}
        {/* ================================================================ */}
        <section id="cv-experience" className="mt-16 sm:mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-[#111111] pb-4">
            <div>
              <p className="museum-caption text-[#C81D25]">[ 01.1 · WORK EXPERIENCE ]</p>
              <h2 className="mt-1.5 font-serif text-4xl leading-[0.96] tracking-[-0.035em] text-[#111111] sm:text-5xl">
                Work Experience
              </h2>
            </div>
            <p className="font-mono-index text-[11px] font-bold tracking-[0.1em] tabular-nums text-[#111111] uppercase">
              {totalRoles} ROLES · 2022 – 2026
            </p>
          </div>

          <div ref={timelineRef} className="relative pl-9 sm:pl-14 lg:pl-16">
            {/* Scroll-Drawn Crimson Ink Progress Thread */}
            <div
              aria-hidden="true"
              className="no-print pointer-events-none absolute top-4 bottom-6 left-1 w-6 sm:left-3 sm:w-8"
            >
              <svg
                viewBox="0 0 32 1000"
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
              >
                <path
                  d="M 16 0 L 16 1000"
                  fill="none"
                  stroke="#111111"
                  strokeOpacity="0.18"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                />
                <path
                  d="M 16 0 L 16 1000"
                  fill="none"
                  stroke="#C81D25"
                  strokeWidth="2.2"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={Math.max(0, 1 - timelineProgress)}
                  style={{ transition: 'stroke-dashoffset 120ms ease-out' }}
                />
              </svg>
            </div>

            <div className="space-y-6">
              {ABOUT_ME_DATA.experience.map((role, idx) => {
                const threshold = idx / Math.max(1, totalRoles - 1);
                const reached = timelineProgress >= threshold * 0.92;

                return (
                  <article
                    key={role.id}
                    className="print-card-flat relative rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-5 shadow-[4px_4px_0_#111111] sm:p-7 lg:p-8"
                  >
                    {/* Crisp Square Ink Registration Mark */}
                    <span
                      aria-hidden="true"
                      className={`no-print absolute top-8 -left-[30px] flex h-4 w-4 items-center justify-center border-[1.5px] border-[#111111] transition-colors duration-200 sm:-left-[43px] lg:-left-[51px] ${
                        reached ? 'bg-[#C81D25]' : 'bg-[#F6F4EF]'
                      }`}
                    />

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                      <div className={role.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-index text-[10.5px] tracking-[0.08em] uppercase">
                          <span className="font-bold tabular-nums text-[#C81D25]">
                            0{idx + 1} / {role.period}
                          </span>
                          <span aria-hidden="true" className="text-[#111111]/30">
                            ·
                          </span>
                          <span className="text-[#42403C]">{role.location}</span>
                        </div>

                        <h3 className="mt-2.5 font-serif text-3xl leading-[1] tracking-[-0.03em] text-[#111111] sm:text-[2.15rem]">
                          {role.organization}
                        </h3>
                        <p className="mt-1 font-mono-index text-xs font-medium text-[#2D3A8C] uppercase">
                          {role.role}
                        </p>

                        <ul className="mt-4 max-w-[52ch] space-y-2 text-sm leading-[1.72] text-[#111111]/90">
                          {role.highlights.map((bullet) => (
                            <li key={bullet} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="font-mono-index mt-0.5 shrink-0 text-[11px] font-bold text-[#C81D25]"
                              >
                                —
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {role.tools && role.tools.length > 0 && (
                          <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#111111]/15 pt-3 font-mono-index text-[10.5px] text-[#42403C]">
                            {role.tools.map((tool, tIdx) => (
                              <span key={tool} className="inline-flex items-center gap-2.5">
                                {tIdx > 0 && <span aria-hidden="true">/</span>}
                                <span>{tool}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {role.image && (
                        <div className="lg:col-span-5">
                          <figure className="riso-halftone-cobalt flex h-full flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] p-2.5">
                            <div className="aspect-[16/10] w-full overflow-hidden border border-[#111111] bg-[#FFFFFF] p-1">
                              <ExhibitImage
                                src={role.image}
                                alt={role.imageAlt}
                                title={role.organization}
                                caption={role.period}
                                subtitle={role.role}
                                badge={role.period}
                                variant="artifact"
                                fit="contain"
                              />
                            </div>
                            <figcaption className="font-mono-index mt-2 bg-[#FFFFFF] border border-[#111111] px-2.5 py-1.5 text-[10px] tracking-[0.04em] text-[#111111]">
                              FIG. 0{idx + 1} — {role.artifactCaption}
                            </figcaption>
                          </figure>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. PREVIOUS PROJECTS & CLIENTS                                   */}
        {/* ================================================================ */}
        <section id="cv-projects" className="mt-20">
          <div className="mb-7 border-b-[1.5px] border-[#111111] pb-4">
            <p className="museum-caption text-[#E02B7A]">
              [ 01.2 · PREVIOUS PROJECTS &amp; CLIENTS ]
            </p>
            <h2 className="mt-1.5 font-serif text-4xl leading-[0.96] tracking-[-0.035em] text-[#111111] sm:text-5xl">
              Previous Projects &amp; Clients
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ABOUT_ME_DATA.previousProjects.map((project, idx) => (
              <article
                key={project.id}
                className="print-card-flat flex flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#111111] sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/20 pb-2.5 font-mono-index text-[10px] tracking-[0.1em] uppercase">
                    <span className="font-bold text-[#E02B7A]">0{idx + 1} · CLIENT PROJECT</span>
                    {project.category && <span className="text-[#42403C]">{project.category}</span>}
                  </div>

                  <h3 className="mt-4 font-serif text-3xl leading-[1.02] tracking-[-0.03em] text-[#111111]">
                    {project.client}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-sm leading-[1.78] text-[#42403C]">
                    {project.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 4. EDUCATION (3-COLUMN EDITORIAL TABLE)                          */}
        {/* ================================================================ */}
        <section id="cv-education" className="mt-16 scroll-mt-28 sm:mt-20">
          <div className="mb-6 border-b-[1.5px] border-[#111111] pb-3.5">
            <p className="museum-caption text-[#2D3A8C]">[ 01.3 · EDUCATION ]</p>
            <h2 className="mt-1.5 font-serif text-4xl leading-[0.96] tracking-[-0.035em] text-[#111111]">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="print-card-flat flex flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#2D3A8C]">
              <div>
                <p className="font-mono-index text-[10px] font-bold tracking-[0.1em] text-[#2D3A8C] uppercase">
                  01 · JUNE 2026 – PRESENT (SELF-PACED)
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-[1.06] tracking-[-0.025em] text-[#111111]">
                  MMDC (Mapúa Malayan Digital College)
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#42403C]">
                  BSBA — AI for Business Strategy &amp; Operations
                </p>
              </div>

              <div className="no-print mt-5 border-t border-[#111111]/15 pt-3.5">
                <button
                  type="button"
                  onClick={() => onSwitchSection('school')}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 text-[10.5px] font-medium tracking-[0.08em] text-[#2D3A8C] uppercase underline decoration-[#2D3A8C]/40 underline-offset-4 transition-colors hover:text-[#111111]"
                >
                  <span>Open School Room</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>

            <article className="print-card-flat flex flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#111111]">
              <div>
                <p className="font-mono-index text-[10px] font-bold tracking-[0.1em] tabular-nums text-[#C81D25] uppercase">
                  02 · 2019 – 2021
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-[1.06] tracking-[-0.025em] text-[#111111]">
                  University of the Philippines Diliman
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#42403C]">
                  BA Speech Comm (2021, opted out) · BS MBB (2019, shifted)
                </p>
              </div>
            </article>

            <article className="print-card-flat flex flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#111111]">
              <div>
                <p className="font-mono-index text-[10px] font-bold tracking-[0.1em] tabular-nums text-[#42403C] uppercase">
                  03 · 2017 – 2019
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-[1.06] tracking-[-0.025em] text-[#111111]">
                  UP Rural High School
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#42403C]">
                  SHS Diploma (2019) · JHS Diploma (2017)
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 5. CERTIFICATIONS & UPSKILLING                                   */}
        {/* ================================================================ */}
        <section id="cv-certifications" className="mt-20">
          <div className="flex flex-col justify-between gap-5 border-b-[1.5px] border-[#111111] pb-4 md:flex-row md:items-end">
            <div>
              <p className="museum-caption text-[#2D3A8C]">
                [ 01.4 · CERTIFICATIONS &amp; UPSKILLING ]
              </p>
              <h2 className="mt-1.5 font-serif text-4xl leading-[0.96] tracking-[-0.035em] text-[#111111] sm:text-5xl">
                Certifications &amp; Upskilling
              </h2>
              <p className="mt-2 max-w-[52ch] text-xs leading-relaxed text-[#42403C]">
                Verified professional certifications and completed Smartsheet University coursework.
              </p>
            </div>

            <div
              className="no-print flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filter certificates by category"
            >
              {CERT_ISSUER_GROUPS.map((group) => {
                const active = group === groupFilter;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGroupFilter(group)}
                    className={`font-mono-index cursor-pointer rounded-[2px] border-[1.5px] border-[#111111] px-3 py-1.5 text-[10.5px] font-medium tracking-[0.06em] uppercase transition-colors ${
                      active
                        ? 'bg-[#111111] text-[#FFFFFF] shadow-[2px_2px_0_#2D3A8C]'
                        : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F6F4EF]'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert) =>
              cert.image ? (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  className="print-card-flat group flex cursor-pointer flex-col overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-3 text-left shadow-[4px_4px_0_#111111] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#2D3A8C]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#111111] bg-[#FFFFFF]">
                    <ExhibitImage
                      src={cert.image}
                      alt={cert.imageAlt}
                      title={cert.title}
                      caption={cert.issuer}
                      subtitle={cert.issuerGroup}
                      badge={cert.dateLabel}
                      variant="certificate"
                      fit="contain"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="no-print absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#111111] bg-[#111111] text-[#FFFFFF] transition-colors group-hover:bg-[#2D3A8C]"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-1 pt-4 pb-1">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono-index text-[10px] uppercase">
                        <span className="font-bold text-[#2D3A8C]">{cert.issuer}</span>
                        {cert.dateLabel && (
                          <span className="tabular-nums text-[#42403C]">{cert.dateLabel}</span>
                        )}
                      </div>
                      <h3 className="mt-2 font-serif text-xl leading-[1.1] tracking-[-0.02em] text-[#111111] group-hover:text-[#2D3A8C]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#111111]/15 pt-2.5 font-mono-index text-[10px] text-[#42403C] uppercase">
                      <span>{cert.issuerGroup}</span>
                      <span className="font-bold text-[#111111] group-hover:text-[#2D3A8C]">
                        Inspect ↗
                      </span>
                    </div>
                  </div>
                </button>
              ) : (
                <article
                  key={cert.id}
                  className="print-card-flat flex flex-col justify-between rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-5 shadow-[4px_4px_0_#111111]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-index text-[10px] uppercase">
                      <span className="font-bold text-[#C81D25]">{cert.issuer}</span>
                      {cert.dateLabel && (
                        <span className="tabular-nums text-[#42403C]">{cert.dateLabel}</span>
                      )}
                    </div>
                    <h3 className="mt-3 font-serif text-2xl leading-[1.08] tracking-[-0.02em] text-[#111111]">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-4 border-t border-[#111111]/15 pt-2.5">
                    <span className="font-mono-index text-[10px] tracking-[0.06em] text-[#42403C] uppercase">
                      {cert.issuerGroup}
                    </span>
                  </div>
                </article>
              ),
            )}
          </div>

          {/* Completed Upskilling Plate */}
          <div className="print-card-flat mt-8 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#111111] sm:p-8">
            <p className="museum-caption text-[#2D3A8C]">COMPLETED UPSKILLING</p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ABOUT_ME_DATA.completedUpskilling.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-[2px] border border-[#111111] bg-[#F6F4EF] px-4 py-3.5"
                >
                  <span className="font-mono-index text-[10px] font-bold tracking-[0.08em] text-[#2D3A8C] uppercase">
                    0{idx + 1} · {item.provider}
                  </span>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-[#111111]">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 6. CORE SKILLS & TOOL STACK                                      */}
        {/* ================================================================ */}
        <section id="cv-skills" className="mt-20 space-y-6">
          <div className="border-b-[1.5px] border-[#111111] pb-4">
            <p className="museum-caption text-[#C81D25]">[ 01.5 · SKILLS &amp; TOOL STACK ]</p>
            <h2 className="mt-1.5 font-serif text-4xl leading-[0.96] tracking-[-0.035em] text-[#111111] sm:text-5xl">
              Skills &amp; Tool Stack
            </h2>
          </div>

          <div className="print-card-flat rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#111111] sm:p-8">
            <p className="museum-caption text-[#111111]">CORE SKILLS</p>
            <div className="mt-4 flex flex-wrap gap-2">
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

          <div className="print-card-flat rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#111111] sm:p-8">
            <p className="museum-caption text-[#2D3A8C]">TOOLS</p>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {ABOUT_ME_DATA.toolProficiencies.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[2px] border border-[#111111] bg-[#F6F4EF] p-5"
                >
                  <p className="font-mono-index border-b border-[#111111]/20 pb-2 text-[10.5px] font-bold tracking-[0.1em] text-[#111111] uppercase">
                    {group.category}
                  </p>
                  <p className="mt-3 text-xs leading-[1.85] text-[#42403C]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ================================================================ */}
      {/* CERTIFICATE LIGHTBOX MODAL                                       */}
      {/* ================================================================ */}
      {lightboxCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspect ${lightboxCert.title}`}
          onClick={() => setLightboxCert(null)}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/75 p-4 pt-20 sm:p-8 sm:pt-24"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-rise flex max-h-[calc(100dvh-7rem)] w-full max-w-[820px] flex-col overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] shadow-[8px_8px_0_#2D3A8C]"
          >
            <div className="flex items-center justify-between gap-4 border-b-[1.5px] border-[#111111] bg-[#F6F4EF] px-6 py-4">
              <div className="flex flex-wrap items-center gap-2 font-mono-index text-[10.5px] uppercase">
                <span className="font-bold text-[#2D3A8C]">{lightboxCert.issuer}</span>
                {lightboxCert.dateLabel && (
                  <span className="tabular-nums text-[#42403C]">· {lightboxCert.dateLabel}</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setLightboxCert(null)}
                aria-label="Close certificate lightbox"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-[#111111] bg-[#FFFFFF] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="page-scroll flex-1 overflow-y-auto p-6 sm:p-8">
              <div className="aspect-[16/10] w-full overflow-hidden border-[1.5px] border-[#111111] bg-[#FFFFFF] p-2">
                <ExhibitImage
                  src={lightboxCert.image}
                  alt={lightboxCert.imageAlt}
                  title={lightboxCert.title}
                  caption={lightboxCert.issuer}
                  subtitle={lightboxCert.issuerGroup}
                  badge={lightboxCert.dateLabel}
                  variant="certificate"
                />
              </div>

              <div className="mt-6">
                <h3 className="font-serif text-3xl tracking-[-0.03em] text-[#111111]">
                  {lightboxCert.title}
                </h3>
                <p className="font-mono-index mt-2 text-xs text-[#42403C]">
                  {lightboxCert.issuer}
                  {lightboxCert.dateLabel ? ` · ${lightboxCert.dateLabel}` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t-[1.5px] border-[#111111] bg-[#F6F4EF] px-6 py-3.5">
              <span className="font-mono-index text-[10.5px] tracking-[0.08em] text-[#42403C] uppercase">
                {lightboxCert.issuerGroup}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  disabled={certsWithImages.length <= 1}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-3.5 py-2 text-[11px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  disabled={certsWithImages.length <= 1}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-3.5 py-2 text-[11px] font-medium text-[#FFFFFF] uppercase transition-colors hover:bg-[#2D3A8C] hover:border-[#2D3A8C] disabled:opacity-40"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </FullPageShell>
  );
}
