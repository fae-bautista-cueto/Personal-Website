import { ArrowLeft, Printer } from 'lucide-react';
import { ABOUT_ME_DATA, PORTRAIT_IMAGE } from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';

interface AboutMeViewProps {
  onBackToRoom: () => void;
  isExiting: boolean;
}

export function AboutMeView({ onBackToRoom, isExiting }: AboutMeViewProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="About Me — Editorial Monograph and CV"
      onClick={onBackToRoom}
      className={`fixed inset-x-0 top-14 bottom-0 z-30 flex items-center justify-center bg-[#292824]/25 p-3 transition-opacity duration-200 sm:p-6 md:p-8 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Centered Heavyweight Editorial Monograph Sheet */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`print-cv-shell flex max-h-full w-full max-w-[960px] flex-col overflow-hidden border border-[#292824]/18 bg-[#FFFCF6] shadow-[0_32px_84px_-28px_rgba(41,40,36,0.38)] transition-all duration-200 ${
          isExiting ? 'translate-y-4 scale-[0.985] opacity-0' : 'animate-facet-sheet'
        }`}
      >
        {/* Top Monograph Ribbon */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-[#E6DCCE] bg-[#F6F1E8] px-5 py-3.5 sm:px-10">
          <button
            type="button"
            onClick={onBackToRoom}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#292824] transition-colors hover:text-[#B66D4C] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Room</span>
          </button>

          <span className="museum-caption hidden text-[#85866D] sm:inline">
            01 · Editorial Monograph &amp; Curriculum Vitae
          </span>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex cursor-pointer items-center gap-2 bg-[#292824] px-3.5 py-2 text-xs font-medium text-[#FFFCF6] transition-colors hover:bg-[#B66D4C] whitespace-nowrap shrink-0"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print / Save CV</span>
          </button>
        </div>

        {/* Scrollable Generous-Margin Monograph Paper Interior */}
        <div className="drawer-scroll flex-1 overflow-y-auto px-6 py-8 sm:px-12 sm:py-11">
          {/* Masthead */}
          <header className="flex flex-col justify-between gap-6 border-b border-[#292824]/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="museum-caption text-[#B66D4C]">Folio 01 · Curriculum Vitae</p>
              <h2 className="mt-2 font-serif text-4xl leading-none text-[#292824] sm:text-5xl">
                {ABOUT_ME_DATA.fullName}
              </h2>
              <p className="mt-3 text-base font-medium text-[#292824]/80">
                {ABOUT_ME_DATA.headline}
              </p>
            </div>

            <div className="text-xs leading-relaxed text-[#292824]/65 sm:text-right">
              <p>{ABOUT_ME_DATA.location}</p>
              <p className="mt-0.5 font-medium text-[#292824]">{ABOUT_ME_DATA.email}</p>
            </div>
          </header>

          {/* Asymmetric 2-Column Editorial Monograph Layout */}
          <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Margin Rail: Portrait, Skills, Certifications */}
            <aside className="space-y-8 lg:col-span-4">
              <figure className="border border-[#E6DCCE] bg-[#F6F1E8] p-2.5">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#EAE0D0]">
                  <ExhibitImage
                    src={PORTRAIT_IMAGE}
                    alt="Editorial studio portrait of Faye Bautista"
                    title="Faye Bautista"
                    caption="Plate 01"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between text-[11px] text-[#85866D]">
                  <span>Faye Bautista</span>
                  <span className="museum-caption">Plate 01</span>
                </figcaption>
              </figure>

              {/* Core Capabilities */}
              <section aria-labelledby="cv-skills-heading" className="border-t border-[#E6DCCE] pt-6">
                <h3 id="cv-skills-heading" className="museum-caption text-[#B66D4C]">
                  Capabilities &amp; Craft
                </h3>
                <div className="mt-4 space-y-5">
                  {ABOUT_ME_DATA.skills.map((group) => (
                    <div key={group.category}>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#292824]">
                        {group.category}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#292824]/75">
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications */}
              <section aria-labelledby="cv-certs-heading" className="border-t border-[#E6DCCE] pt-6">
                <h3 id="cv-certs-heading" className="museum-caption text-[#85866D]">
                  Certifications
                </h3>
                <ul className="mt-4 space-y-3.5 text-sm">
                  {ABOUT_ME_DATA.certifications.map((cert) => (
                    <li key={cert.title} className="border-b border-[#E6DCCE]/70 pb-3 last:border-b-0 last:pb-0">
                      <p className="font-medium leading-snug text-[#292824]">{cert.title}</p>
                      <p className="mt-1 text-xs text-[#85866D]">
                        {cert.issuer} · <span className="tabular-nums">{cert.year}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </aside>

            {/* Right Main Editorial Body: Summary, Experience, Education */}
            <div className="space-y-9 lg:col-span-8 lg:border-l lg:border-[#E6DCCE] lg:pl-10">
              {/* Summary */}
              <section aria-labelledby="cv-summary-heading">
                <h3 id="cv-summary-heading" className="museum-caption text-[#85866D]">
                  Profile Summary
                </h3>
                <p className="editorial-dropcap mt-4 text-[15px] leading-[1.82] text-[#292824]/85">
                  {ABOUT_ME_DATA.summary}
                </p>
              </section>

              {/* Experience Timeline */}
              <section aria-labelledby="cv-experience-heading" className="border-t border-[#E6DCCE] pt-8">
                <h3 id="cv-experience-heading" className="museum-caption text-[#B66D4C]">
                  Selected Experience
                </h3>
                <div className="mt-5 space-y-7">
                  {ABOUT_ME_DATA.experience.map((item) => (
                    <article
                      key={`${item.period}-${item.role}`}
                      className="border-b border-[#E6DCCE]/75 pb-6 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-2xl leading-snug text-[#292824]">
                          {item.role}
                        </h4>
                        <span className="text-xs font-medium tabular-nums text-[#85866D]">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#292824]/60">
                        {item.organization} · {item.location}
                      </p>
                      <ul className="mt-4 space-y-2.5 text-sm leading-[1.75] text-[#292824]/82">
                        {item.highlights.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span aria-hidden="true" className="text-[#B66D4C]">
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section aria-labelledby="cv-education-heading" className="border-t border-[#E6DCCE] pt-8">
                <h3 id="cv-education-heading" className="museum-caption text-[#85866D]">
                  Education
                </h3>
                <div className="mt-4 space-y-4">
                  {ABOUT_ME_DATA.education.map((edu) => (
                    <article
                      key={edu.institution}
                      className="border border-[#E6DCCE] bg-[#F6F1E8] p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-2xl text-[#292824]">{edu.institution}</h4>
                        <span className="text-xs font-medium text-[#B66D4C]">{edu.period}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-[#292824]/85">{edu.program}</p>
                      <p className="mt-1 text-xs text-[#85866D]">{edu.honors}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#292824]/75">{edu.focus}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
