import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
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
  { id: 'cv-certifications', label: 'Certifications' },
  { id: 'cv-education', label: 'Education & Craft' },
] as const;

type CvAnchorId = (typeof CV_ANCHORS)[number]['id'];

const PILLAR_TINTS = [
  { bg: 'bg-[#F9D8E4]/65', ink: 'text-[#7B2547]' },
  { bg: 'bg-[#CDE8F5]/70', ink: 'text-[#174E6B]' },
  { bg: 'bg-[#F7F6B8]/70', ink: 'text-[#5E5806]' },
] as const;

export function AboutMeView({ onBackToRoom, onSwitchSection, isExiting }: AboutMeViewProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const [activeAnchor, setActiveAnchor] = useState<CvAnchorId>('cv-overview');
  const [timelineProgress, setTimelineProgress] = useState<number>(() =>
    prefersReducedMotion() ? 1 : 0.14,
  );
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const portraitSrc = useMemo(() => getActivePortraitImage(), []);

  // Certifications filters + Lightbox
  const [issuerFilter, setIssuerFilter] = useState<CertIssuerGroupFilter>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [lightboxCert, setLightboxCert] = useState<CertificationItem | null>(null);

  const certYears = useMemo(() => {
    const years = Array.from(new Set(ABOUT_ME_DATA.certifications.map((c) => c.year))).sort(
      (a, b) => Number(b) - Number(a),
    );
    return ['All', ...years];
  }, []);

  const filteredCerts = useMemo(() => {
    return ABOUT_ME_DATA.certifications.filter((cert) => {
      const matchIssuer = issuerFilter === 'All' || cert.issuerGroup === issuerFilter;
      const matchYear = yearFilter === 'All' || cert.year === yearFilter;
      return matchIssuer && matchYear;
    });
  }, [issuerFilter, yearFilter]);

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

  // Capture Escape when certificate lightbox is open so it closes the lightbox first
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ABOUT_ME_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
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

  const toggleRoleExpanded = (id: string) => {
    setExpandedRoles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const stepLightbox = (delta: -1 | 1) => {
    if (!lightboxCert || filteredCerts.length <= 1) return;
    const idx = filteredCerts.findIndex((c) => c.id === lightboxCert.id);
    const nextIdx = (Math.max(0, idx) + delta + filteredCerts.length) % filteredCerts.length;
    setLightboxCert(filteredCerts[nextIdx]);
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
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1E1C1A] text-[#FFFCF8]'
                      : 'text-[#524B47] hover:bg-[#F9D8E4]/60 hover:text-[#1E1C1A]'
                  }`}
                >
                  {anchor.label}
                </button>
              );
            })}

            <span className="mx-1 hidden h-4 w-[1px] bg-[#1E1C1A]/12 sm:inline-block" aria-hidden="true" />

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
        {/* 1. MOBJOURNAL-STYLE EDITORIAL MONOGRAPH HERO BAND                */}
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

                {/* Crisp Tearoom-Style Micro Index Tag */}
                <span className="no-print font-mono-index absolute -bottom-3 -right-2 rounded-full border border-[#1E1C1A]/12 bg-[#F7F6B8] px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#5E5806] shadow-sm">
                  [ portrait · 01 ]
                </span>
              </div>
            </div>

            {/* Mobjournal Tall Editorial Serif Header, Squiggle Accent & Actions */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F9D8E4] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#7B2547] uppercase">
                  [ 01 · editorial cv ]
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CDE8F5]/80 px-3.5 py-1 text-xs font-medium text-[#174E6B]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ABOUT_ME_DATA.location}</span>
                </span>
              </div>

              <div className="relative mt-4 inline-block">
                <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.015em] text-[#1E1C1A] sm:text-6xl lg:text-[4.5rem]">
                  {ABOUT_ME_DATA.fullName}
                </h1>
                {/* Single hand-drawn terracotta/red squiggle stroke (#D94E3B) */}
                <SquiggleAccent
                  variant="loop"
                  className="no-print -mt-1.5 -ml-2 h-8 w-36 sm:h-9 sm:w-44"
                />
              </div>

              <p className="mt-2 text-base font-medium text-[#A63324] sm:text-lg">
                {ABOUT_ME_DATA.positioning}
              </p>

              <p className="editorial-dropcap mt-5 max-w-2xl text-[15px] leading-[1.85] text-[#1E1C1A]/88">
                {ABOUT_ME_DATA.summary}
              </p>

              {/* Action Row: Download CV + Copy Email + Inquire */}
              <div className="no-print mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadCv}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1C1A] px-6 py-3 text-xs font-medium tracking-wide text-[#FFFCF8] shadow-[0_14px_30px_-16px_rgba(30,28,26,0.48)] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1E1C1A]/15 bg-[#FFFCF8] px-5 py-3 text-xs font-medium text-[#1E1C1A] transition-all hover:border-[#D94E3B] hover:text-[#A63324] whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#174E6B]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#D94E3B]" aria-hidden="true" />
                  )}
                  <span>{copiedEmail ? 'Email Copied' : ABOUT_ME_DATA.email}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSwitchSection('contact')}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E5DCF7] px-4 py-3 text-xs font-medium text-[#4A337D] transition-colors hover:bg-[#D94E3B] hover:text-[#FFFCF8] whitespace-nowrap shrink-0"
                >
                  <span>Say Hi</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* 3 Expressive Monograph Pillars: Think / Create / Build */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-4 border-t border-[#1E1C1A]/8 pt-8 md:grid-cols-3">
            {ABOUT_ME_DATA.pillars.map((pillar, pIdx) => {
              const tint = PILLAR_TINTS[pIdx % PILLAR_TINTS.length];
              return (
                <div
                  key={pillar.label}
                  className={`rounded-[28px] p-5 ${tint.bg}`}
                >
                  <span className={`museum-caption ${tint.ink}`}>
                    0{pIdx + 1} // {pillar.label}
                  </span>
                  <p className="mt-2 font-serif text-xl text-[#1E1C1A]">{pillar.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#524B47]">{pillar.detail}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2. EXPERIENCE TIMELINE WITH SCROLL-DRAWN CURVED PROGRESS SPINE   */}
        {/* ================================================================ */}
        <section id="cv-experience" className="mt-16 sm:mt-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 px-1">
            <div>
              <p className="museum-caption text-[#9A3B20]">01.1 // Career Trajectory</p>
              <h2 className="mt-2 font-serif text-3xl text-[#1E1C1A] sm:text-4xl">
                Experience &amp; Operating Timeline
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#524B47]">
              Scroll to trace the timeline spine. Each role pairs impact notes with an un-tinted
              artifact frame and expandable stack context.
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
                {/* Soft peach curved track */}
                <path
                  d="M 24 0 C 40 90, 8 190, 24 285 C 40 380, 8 480, 24 575 C 40 670, 8 770, 24 865 C 36 930, 20 970, 24 1000"
                  fill="none"
                  stroke="#F7DDD0"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Scroll-driven terracotta-red progress stroke */}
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

            {/* Timeline Cards */}
            <div className="space-y-6 sm:space-y-7">
              {ABOUT_ME_DATA.experience.map((role, idx) => {
                const threshold = idx / Math.max(1, totalRoles - 1);
                const reached = timelineProgress >= threshold * 0.92;
                const isExpanded = !!expandedRoles[role.id];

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
                      {/* Left / Main Role Details */}
                      <div className="lg:col-span-8">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-index rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] font-bold tabular-nums text-[#1E1C1A]">
                            {role.period}
                          </span>
                          <span className="font-mono-index rounded-full bg-[#F0EAFC] px-3 py-1 text-[10px] font-bold text-[#543E8E]">
                            {role.focusTag}
                          </span>
                          <span className="text-xs text-[#524B47]">{role.location}</span>
                        </div>

                        <h3 className="mt-3 font-serif text-2xl leading-snug text-[#1E1C1A] sm:text-[1.7rem]">
                          {role.organization}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[#9A3B20]">{role.role}</p>

                        <p className="mt-3.5 text-sm leading-relaxed text-[#1E1C1A]/86">
                          {role.summary}
                        </p>

                        {/* Scannable Impact Bullets */}
                        <ul className="mt-4 space-y-2.5 text-sm leading-[1.72] text-[#1E1C1A]/88">
                          {role.highlights.map((bullet) => (
                            <li key={bullet} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DF6B4A]"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Expandable Additional Context & Tools */}
                        {isExpanded && (
                          <div className="mt-4 space-y-3 rounded-[24px] bg-[#FAF2EE] p-4 text-sm text-[#1E1C1A]/88">
                            {role.expandedDetails?.map((detail) => (
                              <p key={detail} className="leading-relaxed">
                                {detail}
                              </p>
                            ))}
                            {role.tools && role.tools.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {role.tools.map((tool) => (
                                  <span
                                    key={tool}
                                    className="font-mono-index rounded-full bg-[#FFFDFB] px-3 py-1 text-[10px] font-bold text-[#524B47]"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {((role.expandedDetails && role.expandedDetails.length > 0) ||
                          (role.tools && role.tools.length > 0)) && (
                          <button
                            type="button"
                            onClick={() => toggleRoleExpanded(role.id)}
                            aria-expanded={isExpanded}
                            className="no-print mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FAF2EE] px-3.5 py-1.5 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB]"
                          >
                            <span>{isExpanded ? 'Hide Context & Tools' : 'Expand Context & Tools'}</span>
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        )}
                      </div>

                      {/* Right: Crisp White Un-tinted Artifact Slot */}
                      <div className="lg:col-span-4">
                        <figure className="flex h-full flex-col justify-between overflow-hidden rounded-[26px] bg-[#FAF2EE] p-2.5">
                          <div className="aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-[#FFFFFF] p-1.5 ring-1 ring-[#1E1C1A]/8">
                            <div className="h-full w-full overflow-hidden rounded-[14px] bg-[#FFFFFF]">
                              <ExhibitImage
                                src={role.image}
                                alt={role.imageAlt}
                                title={role.artifactCaption}
                                caption={role.organization}
                                subtitle={role.role}
                                badge={role.period}
                                variant="artifact"
                              />
                            </div>
                          </div>
                          <figcaption className="font-mono-index mt-2.5 px-2 pb-1 text-[10px] text-[#524B47]">
                            {role.artifactCaption}
                          </figcaption>
                        </figure>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. CERTIFICATIONS GALLERY (UN-TINTED FRAMES + ZOOM LIGHTBOX)     */}
        {/* ================================================================ */}
        <section id="cv-certifications" className="mt-20">
          <div className="flex flex-col justify-between gap-5 px-1 md:flex-row md:items-end">
            <div>
              <p className="museum-caption text-[#543E8E]">
                01.2 // Credentials &amp; Accreditations
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#1E1C1A] sm:text-4xl">
                Certifications Gallery
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#524B47]">
                Click any credential plate to zoom in full-screen. Filter by issuer domain or year
                below.
              </p>
            </div>

            {/* Year Filter Pills */}
            <div
              className="no-print flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter certificates by year"
            >
              {certYears.map((yr) => {
                const active = yr === yearFilter;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setYearFilter(yr)}
                    className={`font-mono-index cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-bold tabular-nums transition-all ${
                      active
                        ? 'bg-[#DF6B4A] text-[#FFFDFB]'
                        : 'zine-sticker bg-[#FFFDFB] text-[#524B47] hover:bg-[#F7DDD0] hover:text-[#1E1C1A]'
                    }`}
                  >
                    {yr === 'All' ? 'All Years' : yr}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Issuer Group Filter Pills */}
          <div
            className="no-print mt-5 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter certificates by issuer domain"
          >
            {CERT_ISSUER_GROUPS.map((group) => {
              const active = group === issuerFilter;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIssuerFilter(group)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#1E1C1A] text-[#FFFDFB] shadow-[0_10px_24px_-14px_rgba(30,28,26,0.5)]'
                      : 'zine-sticker bg-[#FFFDFB] text-[#524B47] hover:bg-[#F0EAFC] hover:text-[#543E8E]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          {/* Interactive Crisp White Un-tinted Certificate Cards Grid */}
          {filteredCerts.length === 0 ? (
            <div className="mt-7 rounded-[32px] border-2 border-white bg-[#FFFDFB] p-10 text-center">
              <p className="font-serif text-xl text-[#1E1C1A]">No credentials match that filter.</p>
              <button
                type="button"
                onClick={() => {
                  setIssuerFilter('All');
                  setYearFilter('All');
                }}
                className="mt-4 cursor-pointer rounded-full bg-[#1E1C1A] px-5 py-2 text-xs font-medium text-[#FFFDFB] hover:bg-[#DF6B4A]"
              >
                Show All Credentials
              </button>
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCerts.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  className="print-card-flat zine-sticker group flex cursor-pointer flex-col overflow-hidden rounded-[30px] bg-[#FFFDFB] p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_-24px_rgba(30,28,26,0.22)]"
                >
                  {/* Un-tinted Crisp White Certificate Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#FFFFFF] ring-1 ring-[#1E1C1A]/10">
                    <ExhibitImage
                      src={cert.image}
                      alt={cert.imageAlt}
                      title={cert.title}
                      caption={cert.issuer}
                      subtitle={cert.issuerGroup}
                      badge={cert.year}
                      variant="certificate"
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="no-print absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1E1C1A]/88 text-[#FFFDFB] opacity-85 transition-all group-hover:scale-105 group-hover:bg-[#DF6B4A] group-hover:opacity-100"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-2.5 pt-4 pb-2">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-mono-index text-[10px] font-bold text-[#9A3B20] uppercase">
                          {cert.issuer}
                        </span>
                        <span className="font-mono-index rounded-full bg-[#FAF2EE] px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-[#524B47]">
                          {cert.year}
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-xl leading-snug text-[#1E1C1A] transition-colors group-hover:text-[#9A3B20]">
                        {cert.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#524B47]">
                        {cert.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#1E1C1A]/8 pt-3 text-[11px] text-[#524B47]">
                      <span>{cert.issuerGroup}</span>
                      <span className="font-medium text-[#1E1C1A] group-hover:text-[#9A3B20]">
                        Inspect ↗
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* ================================================================ */}
        {/* 4. EDUCATION & UPSKILLING + TOOL PROFICIENCIES                   */}
        {/* ================================================================ */}
        <section id="cv-education" className="mt-20 space-y-8">
          <div className="px-1">
            <p className="museum-caption text-[#1C5A85]">
              01.3 // Academic Foundations &amp; Craft
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#1E1C1A] sm:text-4xl">
              Education, Upskilling &amp; Toolkit
            </h2>
          </div>

          {/* Education Curved Cards */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {ABOUT_ME_DATA.education.map((edu, idx) => {
              const isPrimary = idx === 0;
              return (
                <article
                  key={edu.id}
                  className={`print-card-flat flex flex-col justify-between rounded-[34px] border-2 border-white bg-[#FFFDFB] p-6 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.14),0_0_0_1px_rgba(30,28,26,0.06)] sm:p-8 ${
                    isPrimary ? 'lg:col-span-12' : 'lg:col-span-6'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#E5F4FD] px-3.5 py-1 text-[10px] font-bold text-[#1C5A85] uppercase">
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{edu.period}</span>
                      </span>
                      <span className="font-mono-index text-[11px] font-bold text-[#543E8E]">
                        {edu.honors}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl leading-snug text-[#1E1C1A] sm:text-3xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#1E1C1A]/88">{edu.program}</p>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#524B47]">
                      {edu.focus}
                    </p>
                    {edu.note && (
                      <p className="mt-3 font-serif text-base italic text-[#9A3B20]">
                        {edu.note}
                      </p>
                    )}
                  </div>

                  {isPrimary && (
                    <div className="no-print mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => onSwitchSection('school')}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2.5 text-xs font-medium text-[#FFFDFB] transition-colors hover:bg-[#DF6B4A]"
                      >
                        <span>Explore Full MMDC Study Zine</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Compact Upskilling Pills + Tool Proficiencies */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Continuous Upskilling Cloud */}
            <div className="print-card-flat rounded-[34px] border-2 border-white bg-[#FFFDFB] p-6 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.14)] sm:p-8 lg:col-span-5">
              <div className="flex items-center gap-2 text-[#7F4D00]">
                <Sparkles className="h-4 w-4 text-[#F2B441]" aria-hidden="true" />
                <span className="museum-caption">Continuous Upskilling</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl text-[#1E1C1A]">Active Focus Areas</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {ABOUT_ME_DATA.upskillingPills.map((pill, i) => {
                  const chipColors = [
                    'bg-[#FEF1D2] text-[#7F4D00]',
                    'bg-[#FDE7DF] text-[#9A3B20]',
                    'bg-[#F0EAFC] text-[#543E8E]',
                    'bg-[#E5F4FD] text-[#1C5A85]',
                  ];
                  return (
                    <span
                      key={pill}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${chipColors[i % chipColors.length]}`}
                    >
                      {pill}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Tool Proficiencies */}
            <div className="print-card-flat rounded-[34px] border-2 border-white bg-[#FFFDFB] p-6 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.14)] sm:p-8 lg:col-span-7">
              <p className="museum-caption text-[#543E8E]">Daily Stack &amp; Systems</p>
              <h3 className="mt-2 font-serif text-2xl text-[#1E1C1A]">Tool Proficiencies</h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {ABOUT_ME_DATA.toolProficiencies.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-[24px] bg-[#FAF2EE] p-4"
                  >
                    <p className="font-mono-index text-[11px] font-bold text-[#1E1C1A]">
                      {group.category}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full bg-[#FFFDFB] px-2.5 py-1 text-[11px] text-[#1E1C1A]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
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
            className="animate-modal-rise flex max-h-[calc(100dvh-7rem)] w-full max-w-[820px] flex-col overflow-hidden rounded-[36px] border-2 border-white bg-[#FFFDFB] shadow-[0_36px_90px_-24px_rgba(20,18,15,0.55)]"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#1E1C1A]/8 bg-[#FAF2EE] px-6 py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono-index rounded-full bg-[#FDE7DF] px-3 py-1 text-[10px] font-bold text-[#9A3B20] uppercase">
                  {lightboxCert.issuer}
                </span>
                <span className="font-mono-index text-[11px] tabular-nums text-[#524B47]">
                  {lightboxCert.year} · {lightboxCert.credentialCode}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxCert(null)}
                aria-label="Close certificate lightbox"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFFDFB] text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB]"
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
                    subtitle={`${lightboxCert.issuerGroup} · ${lightboxCert.credentialCode}`}
                    badge={lightboxCert.year}
                    variant="certificate"
                  />
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-serif text-2xl text-[#1E1C1A] sm:text-3xl">
                  {lightboxCert.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#524B47]">
                  {lightboxCert.summary}
                </p>
              </div>
            </div>

            {/* Lightbox Stepping Footer */}
            <div className="flex items-center justify-between gap-3 border-t border-[#1E1C1A]/8 bg-[#FAF2EE] px-6 py-3.5">
              <span className="font-mono-index text-[11px] text-[#524B47]">
                {lightboxCert.issuerGroup}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  disabled={filteredCerts.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FFFDFB] px-4 py-2 text-xs font-medium text-[#1E1C1A] transition-colors hover:bg-[#1E1C1A] hover:text-[#FFFDFB] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  disabled={filteredCerts.length <= 1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1E1C1A] px-4 py-2 text-xs font-medium text-[#FFFDFB] transition-colors hover:bg-[#DF6B4A] disabled:opacity-40"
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
