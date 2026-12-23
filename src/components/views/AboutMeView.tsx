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
  GraduationCap,
  MapPin,
  Sparkles,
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

const PASTEL_PILLS = [
  'bg-[#F9D8E4]/75 text-[#7B2547]',
  'bg-[#CDE8F5]/80 text-[#174E6B]',
  'bg-[#F7F6B8]/80 text-[#5E5806]',
  'bg-[#E5DCF7]/80 text-[#4A337D]',
  'bg-[#F7DDD0]/85 text-[#8C3820]',
] as const;

export function AboutMeView({ onBackToRoom, onSwitchSection, isExiting }: AboutMeViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const [activeAnchor, setActiveAnchor] = useState<CvAnchorId>('cv-overview');
  const [timelineProgress, setTimelineProgress] = useState<number>(() =>
    prefersReducedMotion() ? 1 : 0.14,
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const portraitSrc = useMemo(() => getActivePortraitImage(), []);

  // Certifications filter + Zoom Lightbox
  const [groupFilter, setGroupFilter] = useState<CertIssuerGroupFilter>('All');
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(null);

  const filteredCerts = useMemo(() => {
    if (groupFilter === 'All') return ABOUT_ME_DATA.certifications;
    return ABOUT_ME_DATA.certifications.filter((cert) => cert.issuerGroup === groupFilter);
  }, [groupFilter]);

  // Scroll-driven curved SVG timeline spine + sticky anchor scroll-spy
  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;

      // 1. Update animated curved SVG progress spine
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

      // 2. Update active sticky section anchor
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

  // Capture Escape and Arrow keys when certificate lightbox is open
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
      <div className="mx-auto max-w-[1220px] px-4 pt-24 pb-24 sm:px-8 sm:pt-28">
        {/* Sticky Curved Monograph Index Bar */}
        <div className="no-print sticky top-[64px] z-30 mb-8 flex justify-center sm:top-[70px]">
          <div className="page-scroll flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#1E1C1A]/10 bg-[#FFFCF8]/94 p-1.5 shadow-[0_14px_34px_-18px_rgba(30,28,26,0.16)] backdrop-blur-md">
            {CV_ANCHORS.map((anchor) => {
              const active = activeAnchor === anchor.id;
              return (
                <button
                  key={anchor.id}
                  type="button"
                  onClick={() => scrollToAnchor(anchor.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1E1C1A] text-[#FFFCF8]'
                      : 'text-[#524B47] hover:bg-[#F9D8E4]/60 hover:text-[#1E1C1A]'
                  }`}
                >
                  {anchor.label}
                </button>
              );
            })}

            <span
              className="mx-1 hidden h-4 w-[1px] bg-[#1E1C1A]/12 sm:inline-block"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={handleDownloadCv}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-[#F7DDD0] px-3.5 py-1.5 text-xs font-medium text-[#8C3820] transition-colors hover:bg-[#D94E3B] hover:text-[#FFFCF8] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          </div>
        </div>

        {/* ================================================================ */}
        {/* 1. HEADER & BIO (VERIFIED)                                       */}
        {/* ================================================================ */}
        <section
          id="cv-overview"
          className="print-card-flat relative overflow-hidden rounded-[38px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-6 shadow-[0_24px_64px_-32px_rgba(30,28,26,0.14)] sm:rounded-[44px] sm:p-10 lg:p-12"
        >
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Curved Portrait in Crisp White Frame over Soft Blush/Sky Backing (Locked Single CV Photo) */}
            <div className="mx-auto w-full max-w-[295px] lg:col-span-4 lg:max-w-none">
              <div className="relative">
                <div className="rounded-[34px] bg-gradient-to-br from-[#F9D8E4]/75 via-[#FAF2EE] to-[#CDE8F5]/75 p-3">
                  <div className="overflow-hidden rounded-[26px] bg-[#FFFFFF] p-2 shadow-[0_18px_42px_-22px_rgba(30,28,26,0.2)] ring-1 ring-[#1E1C1A]/8">
                    <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-[#FFFFFF]">
                      <ExhibitImage
                        src={portraitSrc}
                        alt="Portrait of Faye Bautista"
                        title="Faye Bautista"
                        caption="Plate 01"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                {/* Tearoom-style 5-point Star Cutout Micro Tag */}
                <span className="no-print font-mono-index absolute -bottom-3 -right-2 inline-flex items-center gap-1.5 rounded-full border border-[#1E1C1A]/12 bg-[#F7F6B8] px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#5E5806] shadow-sm">
                  <span aria-hidden="true">★</span>
                  <span>[ portrait · 01 ]</span>
                </span>
              </div>
            </div>

            {/* Mobjournal Serif Header, Verified Contact Links & Bio */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F9D8E4] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#7B2547] uppercase">
                  [ 01 · about me / cv ]
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CDE8F5]/80 px-3.5 py-1 text-xs font-medium text-[#174E6B]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ABOUT_ME_DATA.location}</span>
                </span>
              </div>

              <div className="relative mt-4 inline-block">
                <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.015em] text-[#1E1C1A] sm:text-6xl lg:text-[4.4rem]">
                  {ABOUT_ME_DATA.fullName}{' '}
                  <span className="block text-2xl text-[#524B47] sm:inline sm:text-3xl">
                    ({ABOUT_ME_DATA.legalName})
                  </span>
                </h1>
                <SquiggleAccent
                  variant="loop"
                  className="no-print -mt-1.5 -ml-2 h-8 w-36 sm:h-9 sm:w-44"
                />
              </div>

              <p className="mt-2 text-base font-medium text-[#A63324] sm:text-lg">
                {ABOUT_ME_DATA.positioning}
              </p>

              <p className="editorial-dropcap mt-5 max-w-2xl text-[15px] leading-[1.85] text-[#1E1C1A]/90">
                {ABOUT_ME_DATA.bio}
              </p>

              {/* Verified Contact & Actions Row */}
              <div className="no-print mt-7 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadCv}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FFFCF8] shadow-[0_14px_30px_-16px_rgba(30,28,26,0.48)] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('primary-email', ABOUT_ME_DATA.email)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1E1C1A]/15 bg-[#FFFCF8] px-4 py-2.5 text-xs font-medium text-[#1E1C1A] transition-all hover:border-[#D94E3B] hover:text-[#A63324] whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'primary-email' ? (
                    <Check className="h-3.5 w-3.5 text-[#174E6B]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#D94E3B]" aria-hidden="true" />
                  )}
                  <span>
                    {copiedKey === 'primary-email' ? 'Copied' : ABOUT_ME_DATA.email}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('secondary-email', ABOUT_ME_DATA.secondaryEmail)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1E1C1A]/12 bg-[#FAF2EE] px-4 py-2.5 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#F7DDD0] whitespace-nowrap shrink-0"
                >
                  {copiedKey === 'secondary-email' ? (
                    <Check className="h-3.5 w-3.5 text-[#174E6B]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#524B47]" aria-hidden="true" />
                  )}
                  <span>
                    {copiedKey === 'secondary-email' ? 'Copied' : ABOUT_ME_DATA.secondaryEmail}
                  </span>
                </button>

                <a
                  href={ABOUT_ME_DATA.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#CDE8F5]/80 px-4 py-2.5 text-xs font-medium text-[#174E6B] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8] whitespace-nowrap shrink-0"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ABOUT_ME_DATA.portfolioLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={ABOUT_ME_DATA.calendlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E5DCF7] px-4 py-2.5 text-xs font-medium text-[#4A337D] transition-colors hover:bg-[#D94E3B] hover:text-[#FFFCF8] whitespace-nowrap shrink-0"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>30-min Call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Print-only plain contact line for clean PDF output */}
              <p className="mt-4 hidden text-xs text-[#524B47] print:block">
                {ABOUT_ME_DATA.email} | {ABOUT_ME_DATA.secondaryEmail} |{' '}
                {ABOUT_ME_DATA.portfolioLabel} | {ABOUT_ME_DATA.calendlyUrl}
              </p>
            </div>
          </div>

          {/* 3 Verified Framing Cards: Positioning Note, Availability, Timezone Experience */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-4 border-t border-[#1E1C1A]/8 pt-8 md:grid-cols-3">
            <div className="rounded-[26px] bg-[#F9D8E4]/60 p-5">
              <span className="museum-caption text-[#7B2547]">Positioning Note</span>
              <p className="mt-2 font-serif text-2xl leading-tight text-[#1E1C1A]">
                “{ABOUT_ME_DATA.positioningNoteTitle}”
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#1E1C1A]/82">
                {ABOUT_ME_DATA.positioningNoteDetail}
              </p>
            </div>

            <div className="rounded-[26px] bg-[#CDE8F5]/65 p-5">
              <span className="museum-caption text-[#174E6B]">Availability</span>
              <p className="mt-2 font-serif text-2xl leading-tight text-[#1E1C1A]">
                Flexible Engagements
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#1E1C1A]/82">
                {ABOUT_ME_DATA.availabilitySummary}
              </p>
            </div>

            <div className="rounded-[26px] bg-[#F7F6B8]/70 p-5">
              <div className="flex items-center gap-1.5 text-[#5E5806]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="museum-caption">Timezones Experienced</span>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs font-medium text-[#1E1C1A]">
                {ABOUT_ME_DATA.timezoneExperience.map((tz) => (
                  <li key={tz} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5E5806]" aria-hidden="true" />
                    <span>{tz}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. WORK EXPERIENCE (EXACT VERIFIED TIMELINE & BULLETS)           */}
        {/* ================================================================ */}
        <section id="cv-experience" className="mt-16 sm:mt-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 px-1">
            <div>
              <p className="museum-caption text-[#A63324]">[ 01.1 · Work Experience ]</p>
              <h2 className="mt-2 font-serif text-4xl text-[#1E1C1A] sm:text-5xl">
                Work Experience
              </h2>
            </div>
            <p className="font-mono-index text-[11px] text-[#524B47]">
              {totalRoles} ROLES · 2022 – 2026
            </p>
          </div>

          <div ref={timelineRef} className="relative pl-10 sm:pl-16 lg:pl-20">
            {/* Scroll-Drawn Curved SVG Progress Spine */}
            <div
              aria-hidden="true"
              className="no-print pointer-events-none absolute top-4 bottom-6 left-1 w-8 sm:left-3 sm:w-10 lg:left-4 lg:w-12"
            >
              <svg
                viewBox="0 0 48 1000"
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
              >
                <path
                  d="M 24 0 C 40 90, 8 190, 24 285 C 40 380, 8 480, 24 575 C 40 670, 8 770, 24 865 C 36 930, 20 970, 24 1000"
                  fill="none"
                  stroke="#F7DDD0"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 24 0 C 40 90, 8 190, 24 285 C 40 380, 8 480, 24 575 C 40 670, 8 770, 24 865 C 36 930, 20 970, 24 1000"
                  fill="none"
                  stroke="#D94E3B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={Math.max(0, 1 - timelineProgress)}
                  style={{ transition: 'stroke-dashoffset 120ms ease-out' }}
                />
              </svg>
            </div>

            {/* Verified Role Cards */}
            <div className="space-y-6 sm:space-y-7">
              {ABOUT_ME_DATA.experience.map((role, idx) => {
                const threshold = idx / Math.max(1, totalRoles - 1);
                const reached = timelineProgress >= threshold * 0.92;

                return (
                  <article
                    key={role.id}
                    className="print-card-flat relative rounded-[34px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-5 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.12)] transition-all hover:shadow-[0_26px_60px_-26px_rgba(30,28,26,0.18)] sm:rounded-[36px] sm:p-7 lg:p-8"
                  >
                    {/* Animated Terracotta Spine Node */}
                    <span
                      aria-hidden="true"
                      className={`no-print absolute top-9 -left-[31px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-white transition-all duration-300 sm:-left-[45px] lg:-left-[53px] ${
                        reached
                          ? 'scale-115 bg-[#D94E3B] shadow-[0_0_0_5px_rgba(249,216,228,0.9)]'
                          : 'bg-[#F7DDD0]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          reached ? 'bg-[#FFFCF8]' : 'bg-[#FFFCF8]/80'
                        }`}
                      />
                    </span>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                      {/* Main Verified Role Details */}
                      <div className={role.image ? 'lg:col-span-8' : 'lg:col-span-12'}>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-index rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] font-medium tabular-nums text-[#1E1C1A]">
                            {role.period}
                          </span>
                          <span className="text-xs text-[#524B47]">{role.location}</span>
                        </div>

                        <h3 className="mt-3 font-serif text-3xl leading-[1.08] text-[#1E1C1A]">
                          {role.organization}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#A63324]">{role.role}</p>

                        {/* Exact Verbatim Bullets */}
                        <ul className="mt-4 space-y-2.5 text-sm leading-[1.75] text-[#1E1C1A]/90">
                          {role.highlights.map((bullet) => (
                            <li key={bullet} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D94E3B]"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {role.tools && role.tools.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {role.tools.map((tool) => (
                              <span
                                key={tool}
                                className="font-mono-index rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] font-medium text-[#524B47]"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Real Uploaded Proof Frame (omitted when no image exists) */}
                      {role.image && (
                        <div className="lg:col-span-4">
                          <figure className="flex h-full flex-col justify-between overflow-hidden rounded-[26px] bg-[#FAF2EE] p-2.5">
                            <div className="aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#FFFFFF] p-1.5 ring-1 ring-[#1E1C1A]/8">
                              <div className="h-full w-full overflow-hidden rounded-[14px] bg-[#FFFFFF]">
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
                            </div>
                            <figcaption className="font-mono-index mt-2.5 px-2 pb-1 text-[10px] text-[#524B47]">
                              {role.artifactCaption}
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
        {/* 3. PREVIOUS PROJECTS & CLIENTS (VERIFIED)                        */}
        {/* ================================================================ */}
        <section id="cv-projects" className="mt-20">
          <div className="mb-7 px-1">
            <p className="museum-caption text-[#7B2547]">[ 01.2 · Previous Projects &amp; Clients ]</p>
            <h2 className="mt-2 font-serif text-4xl text-[#1E1C1A] sm:text-5xl">
              Previous Projects &amp; Clients
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ABOUT_ME_DATA.previousProjects.map((project, idx) => (
              <article
                key={project.id}
                className="print-card-flat flex flex-col justify-between rounded-[34px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-6 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.12)] sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono-index rounded-full px-3 py-1 text-[10px] font-medium uppercase ${
                        idx % 2 === 0
                          ? 'bg-[#F7F6B8] text-[#5E5806]'
                          : 'bg-[#F9D8E4] text-[#7B2547]'
                      }`}
                    >
                      0{idx + 1} · Client Project
                    </span>
                    {project.category && (
                      <span className="font-mono-index rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] text-[#524B47]">
                        {project.category}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-serif text-3xl leading-tight text-[#1E1C1A]">
                    {project.client}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.8] text-[#1E1C1A]/88">{project.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 4. EDUCATION (COMPACT 3-COLUMN GRID)                             */}
        {/* ================================================================ */}
        <section id="cv-education" className="mt-16 scroll-mt-28 sm:mt-20">
          <div className="mb-5 px-1">
            <p className="museum-caption text-[#174E6B]">[ 01.3 · Education ]</p>
            <h2 className="mt-1.5 font-serif text-3xl text-[#1E1C1A] sm:text-4xl">Education</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Card 1: Current — MMDC */}
            <article className="print-card-flat flex flex-col justify-between rounded-[28px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-5 shadow-[0_16px_40px_-26px_rgba(30,28,26,0.12)]">
              <div>
                <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#CDE8F5] px-3 py-1 text-[10px] font-medium text-[#174E6B]">
                  <GraduationCap className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>June 2026 – present (self-paced)</span>
                </span>
                <h3 className="mt-3 font-serif text-xl leading-snug text-[#1E1C1A]">
                  MMDC (Mapúa Malayan Digital College)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#524B47]">
                  BSBA — AI for Business Strategy &amp; Operations
                </p>
              </div>

              <div className="no-print mt-4 pt-1">
                <button
                  type="button"
                  onClick={() => onSwitchSection('school')}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#FAF2EE] px-3.5 py-1.5 text-[11px] font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8]"
                >
                  <span>Open School</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 2: UP Diliman */}
            <article className="print-card-flat flex flex-col justify-between rounded-[28px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-5 shadow-[0_16px_40px_-26px_rgba(30,28,26,0.12)]">
              <div>
                <span className="font-mono-index inline-flex items-center rounded-full bg-[#F9D8E4]/75 px-3 py-1 text-[10px] font-medium tabular-nums text-[#7B2547]">
                  2019 – 2021
                </span>
                <h3 className="mt-3 font-serif text-xl leading-snug text-[#1E1C1A]">
                  University of the Philippines Diliman
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#524B47]">
                  BA Speech Comm (2021, opted out) · BS MBB (2019, shifted)
                </p>
              </div>
            </article>

            {/* Card 3: UP Rural High School */}
            <article className="print-card-flat flex flex-col justify-between rounded-[28px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-5 shadow-[0_16px_40px_-26px_rgba(30,28,26,0.12)]">
              <div>
                <span className="font-mono-index inline-flex items-center rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] font-medium tabular-nums text-[#524B47]">
                  2017 – 2019
                </span>
                <h3 className="mt-3 font-serif text-xl leading-snug text-[#1E1C1A]">
                  UP Rural High School
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#524B47]">
                  SHS Diploma (2019) · JHS Diploma (2017)
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 5. CERTIFICATIONS & UPSKILLING (UN-TINTED SCAN SLOTS + LIGHTBOX) */}
        {/* ================================================================ */}
        <section id="cv-certifications" className="mt-20">
          <div className="flex flex-col justify-between gap-5 px-1 md:flex-row md:items-end">
            <div>
              <p className="museum-caption text-[#4A337D]">
                [ 01.4 · Certifications &amp; Upskilling ]
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#1E1C1A] sm:text-5xl">
                Certifications &amp; Upskilling
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#524B47]">
                Verified professional certifications and completed Smartsheet University coursework.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="no-print flex flex-wrap items-center gap-2"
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
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all ${
                      active
                        ? 'bg-[#1E1C1A] text-[#FFFCF8] shadow-[0_10px_24px_-14px_rgba(30,28,26,0.45)]'
                        : 'border border-[#1E1C1A]/10 bg-[#FFFFFF] text-[#524B47] hover:bg-[#E5DCF7]/70 hover:text-[#4A337D]'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Verified Editorial Credential Cards (with scan thumbnail only when uploaded) */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert) =>
              cert.image ? (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  className="print-card-flat group flex cursor-pointer flex-col overflow-hidden rounded-[28px] border border-[#1E1C1A]/10 bg-[#FFFFFF] p-3 text-left shadow-[0_16px_40px_-26px_rgba(30,28,26,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_58px_-24px_rgba(30,28,26,0.2)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#FFFFFF] ring-1 ring-[#1E1C1A]/10">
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
                      className="no-print absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1E1C1A]/88 text-[#FFFCF8] opacity-85 transition-all group-hover:scale-105 group-hover:bg-[#D94E3B] group-hover:opacity-100"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-2.5 pt-4 pb-1.5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="font-mono-index text-[10px] font-medium text-[#A63324] uppercase">
                          {cert.issuer}
                        </span>
                        {cert.dateLabel && (
                          <span className="font-mono-index rounded-full bg-[#FAF2EE] px-2.5 py-0.5 text-[10px] tabular-nums text-[#524B47]">
                            {cert.dateLabel}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-serif text-xl leading-snug text-[#1E1C1A] transition-colors group-hover:text-[#A63324]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#1E1C1A]/8 pt-3 text-[11px] text-[#524B47]">
                      <span className="font-mono-index text-[10px]">{cert.issuerGroup}</span>
                      <span className="font-mono-index text-[10px] font-medium text-[#1E1C1A] uppercase group-hover:text-[#D94E3B]">
                        Inspect ↗
                      </span>
                    </div>
                  </div>
                </button>
              ) : (
                <article
                  key={cert.id}
                  className="print-card-flat flex flex-col justify-between rounded-[26px] border border-[#1E1C1A]/10 bg-[#FFFFFF] p-5 shadow-[0_14px_36px_-26px_rgba(30,28,26,0.12)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono-index rounded-full bg-[#FAF2EE] px-2.5 py-0.5 text-[10px] font-medium text-[#A63324] uppercase">
                        {cert.issuer}
                      </span>
                      {cert.dateLabel && (
                        <span className="font-mono-index rounded-full bg-[#E5DCF7]/70 px-2.5 py-0.5 text-[10px] tabular-nums text-[#4A337D]">
                          {cert.dateLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-serif text-xl leading-snug text-[#1E1C1A]">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-4 border-t border-[#1E1C1A]/8 pt-3">
                    <span className="font-mono-index text-[10px] text-[#524B47]">
                      {cert.issuerGroup}
                    </span>
                  </div>
                </article>
              ),
            )}
          </div>

          {/* Completed Upskilling Card (Exact Verified List) */}
          <div className="print-card-flat mt-8 rounded-[34px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-6 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.12)] sm:p-8">
            <div className="flex items-center gap-2 text-[#5E5806]">
              <Sparkles className="h-4 w-4 text-[#D94E3B]" aria-hidden="true" />
              <span className="museum-caption">Completed Upskilling</span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ABOUT_ME_DATA.completedUpskilling.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-[22px] bg-[#FAF2EE] px-4 py-3.5 ring-1 ring-[#1E1C1A]/5"
                >
                  <span
                    className={`font-mono-index inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                      PASTEL_PILLS[idx % PASTEL_PILLS.length]
                    }`}
                  >
                    {item.provider}
                  </span>
                  <p className="mt-2 text-sm font-medium leading-snug text-[#1E1C1A]">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 6. CORE SKILLS & TOOL STACK (100% VERIFIED)                      */}
        {/* ================================================================ */}
        <section id="cv-skills" className="mt-20 space-y-6">
          <div className="px-1">
            <p className="museum-caption text-[#8C3820]">[ 01.5 · Skills &amp; Tool Stack ]</p>
            <h2 className="mt-2 font-serif text-4xl text-[#1E1C1A] sm:text-5xl">
              Skills &amp; Tool Stack
            </h2>
          </div>

          {/* Core Skills */}
          <div className="print-card-flat rounded-[34px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-6 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.12)] sm:p-8">
            <p className="museum-caption text-[#524B47]">Core Skills</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {ABOUT_ME_DATA.coreSkills.map((skill, idx) => (
                <span
                  key={skill}
                  className={`rounded-full px-4 py-2 text-xs font-medium ${
                    PASTEL_PILLS[idx % PASTEL_PILLS.length]
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Full Verified Tool Stack */}
          <div className="print-card-flat rounded-[34px] border border-[#1E1C1A]/8 bg-[#FFFFFF] p-6 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.12)] sm:p-8">
            <p className="museum-caption text-[#4A337D]">Tools</p>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {ABOUT_ME_DATA.toolProficiencies.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[24px] bg-[#FAF2EE] p-5 ring-1 ring-[#1E1C1A]/5"
                >
                  <p className="font-mono-index text-[11px] font-medium text-[#1E1C1A] uppercase">
                    {group.category}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-[#FFFFFF] px-3 py-1 text-xs text-[#1E1C1A] ring-1 ring-[#1E1C1A]/8"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ================================================================ */}
      {/* CERTIFICATE LIGHTBOX MODAL (UN-TINTED WHITE FRAME)               */}
      {/* ================================================================ */}
      {lightboxCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspect ${lightboxCert.title}`}
          onClick={() => setLightboxCert(null)}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1E1C1A]/60 p-4 pt-20 backdrop-blur-sm sm:p-8 sm:pt-24"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-rise flex max-h-[calc(100dvh-7rem)] w-full max-w-[820px] flex-col overflow-hidden rounded-[36px] border border-[#1E1C1A]/10 bg-[#FFFFFF] shadow-[0_36px_90px_-24px_rgba(20,18,15,0.55)]"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#1E1C1A]/8 bg-[#FFFCF8] px-6 py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono-index rounded-full bg-[#F9D8E4] px-3 py-1 text-[10px] font-medium text-[#7B2547] uppercase">
                  {lightboxCert.issuer}
                </span>
                {lightboxCert.dateLabel && (
                  <span className="font-mono-index text-[11px] tabular-nums text-[#524B47]">
                    {lightboxCert.dateLabel}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setLightboxCert(null)}
                aria-label="Close certificate lightbox"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1E1C1A]/10 bg-[#FFFFFF] text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Large Zoomed Un-tinted White Certificate Preview */}
            <div className="page-scroll flex-1 overflow-y-auto p-6 sm:p-8">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[26px] bg-[#FFFFFF] p-2 ring-1 ring-[#1E1C1A]/10">
                <div className="h-full w-full overflow-hidden rounded-[18px] bg-[#FFFFFF]">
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
              </div>

              <div className="mt-6">
                <h3 className="font-serif text-3xl text-[#1E1C1A]">{lightboxCert.title}</h3>
                <p className="font-mono-index mt-2 text-xs text-[#524B47]">
                  {lightboxCert.issuer}
                  {lightboxCert.dateLabel ? ` · ${lightboxCert.dateLabel}` : ''}
                </p>
              </div>
            </div>

            {/* Lightbox Stepping Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-[#1E1C1A]/8 bg-[#FFFCF8] px-6 py-3.5">
              <span className="font-mono-index text-[11px] text-[#524B47]">
                {lightboxCert.issuerGroup}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  disabled={certsWithImages.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFCF8] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  disabled={certsWithImages.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-2 text-xs font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B] disabled:opacity-40"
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
