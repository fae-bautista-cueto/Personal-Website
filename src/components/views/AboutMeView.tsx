import { Printer } from 'lucide-react';
import { ABOUT_ME_DATA, PORTRAIT_IMAGE } from '../../data/exhibitionData';
import { ExhibitImage } from '../ExhibitImage';

export function AboutMeView() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-9">
      {/* CV Header & Portrait */}
      <div className="flex flex-col gap-6 border-b border-[#E6DCCE] pb-7 sm:flex-row sm:items-start">
        <div className="h-36 w-28 shrink-0 overflow-hidden border border-[#E6DCCE] bg-[#F6F1E8]">
          <ExhibitImage
            src={PORTRAIT_IMAGE}
            alt="Editorial portrait of Faye Bautista"
            title="Faye Bautista"
            caption="Portrait"
          />
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="museum-caption text-[#B66D4C]">Curriculum Vitae</p>
              <h2 className="mt-1.5 font-serif text-3xl leading-tight text-[#292824]">
                {ABOUT_ME_DATA.fullName}
              </h2>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="no-print inline-flex cursor-pointer items-center gap-2 border border-[#292824]/25 bg-[#F6F1E8] px-3.5 py-2 text-xs font-medium text-[#292824] transition-colors hover:border-[#292824] hover:bg-[#292824] hover:text-[#FFFCF6] whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
          </div>

          <p className="mt-2 text-sm font-medium text-[#292824]/85">{ABOUT_ME_DATA.headline}</p>
          <p className="mt-1.5 text-xs text-[#292824]/60">
            {ABOUT_ME_DATA.location} · {ABOUT_ME_DATA.email}
          </p>
        </div>
      </div>

      {/* Executive Summary */}
      <section aria-labelledby="cv-summary-heading">
        <h3 id="cv-summary-heading" className="museum-caption text-[#85866D]">
          Summary
        </h3>
        <p className="mt-3 text-[15px] leading-[1.78] text-[#292824]/85">
          {ABOUT_ME_DATA.summary}
        </p>
      </section>

      {/* Experience */}
      <section aria-labelledby="cv-experience-heading" className="border-t border-[#E6DCCE] pt-7">
        <h3 id="cv-experience-heading" className="museum-caption text-[#B66D4C]">
          Experience
        </h3>
        <div className="mt-5 space-y-7">
          {ABOUT_ME_DATA.experience.map((item) => (
            <article key={`${item.period}-${item.role}`} className="border-b border-[#E6DCCE]/70 pb-6 last:border-b-0 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-serif text-xl text-[#292824]">{item.role}</h4>
                <span className="text-xs font-medium tabular-nums text-[#85866D]">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#292824]/65">
                {item.organization} · {item.location}
              </p>
              <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-[#292824]/80">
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
      <section aria-labelledby="cv-education-heading" className="border-t border-[#E6DCCE] pt-7">
        <h3 id="cv-education-heading" className="museum-caption text-[#85866D]">
          Education
        </h3>
        <div className="mt-4 space-y-4">
          {ABOUT_ME_DATA.education.map((edu) => (
            <article key={edu.institution} className="bg-[#F6F1E8] p-5 border border-[#E6DCCE]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-serif text-xl text-[#292824]">{edu.institution}</h4>
                <span className="text-xs font-medium text-[#B66D4C]">{edu.period}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#292824]/85">{edu.program}</p>
              <p className="mt-1.5 text-xs text-[#85866D]">{edu.honors}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#292824]/75">{edu.focus}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section aria-labelledby="cv-skills-heading" className="border-t border-[#E6DCCE] pt-7">
        <h3 id="cv-skills-heading" className="museum-caption text-[#85866D]">
          Core Capabilities &amp; Skills
        </h3>
        <div className="mt-4 divide-y divide-[#E6DCCE] border-y border-[#E6DCCE]">
          {ABOUT_ME_DATA.skills.map((group) => (
            <div key={group.category} className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B66D4C]">
                {group.category}
              </p>
              <p className="text-sm leading-relaxed text-[#292824]/85 sm:col-span-2">
                {group.items.join('  ·  ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section aria-labelledby="cv-certs-heading" className="border-t border-[#E6DCCE] pt-7">
        <h3 id="cv-certs-heading" className="museum-caption text-[#85866D]">
          Certifications &amp; Credentials
        </h3>
        <ul className="mt-4 divide-y divide-[#E6DCCE]">
          {ABOUT_ME_DATA.certifications.map((cert) => (
            <li
              key={cert.title}
              className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm"
            >
              <div>
                <span className="font-medium text-[#292824]">{cert.title}</span>
                <span className="mx-2 text-[#292824]/35" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-[#292824]/65">{cert.issuer}</span>
              </div>
              <span className="text-xs tabular-nums text-[#85866D]">{cert.year}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
