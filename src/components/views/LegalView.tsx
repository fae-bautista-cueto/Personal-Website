import { ArrowLeft } from 'lucide-react';
import {
  CONTACT_DATA,
  type LegalPageId,
  type SectionId,
} from '../../data/exhibitionData';
import { FullPageShell } from '../FullPageShell';

interface LegalViewProps {
  page: LegalPageId;
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  onSwitchLegal: (page: LegalPageId) => void;
  isExiting: boolean;
}

export function LegalView({
  page,
  onBackToRoom,
  onSwitchSection,
  onSwitchLegal,
  isExiting,
}: LegalViewProps) {
  const isPrivacy = page === 'privacy';

  return (
    <FullPageShell
      sectionId={page}
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
    >
      <div className="mx-auto max-w-[820px] px-4 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] sm:px-8 sm:pt-28 sm:pb-24">
        {/* Top Running Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 pb-3.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] uppercase">
          <span>FAYE BAUTISTA · {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}</span>
          <span>Effective 2026</span>
        </div>

        {/* Toggle Between Privacy Policy and Terms */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-[#1C1917]/12 bg-[#FAF8F5] p-1">
            <button
              type="button"
              onClick={() => onSwitchLegal('privacy')}
              aria-current={isPrivacy ? 'page' : undefined}
              className={`font-mono-index min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors sm:min-h-0 ${
                isPrivacy
                  ? 'bg-[#1C1917] font-medium text-[#FAF8F5]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onSwitchLegal('terms')}
              aria-current={!isPrivacy ? 'page' : undefined}
              className={`font-mono-index min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors sm:min-h-0 ${
                !isPrivacy
                  ? 'bg-[#1C1917] font-medium text-[#FAF8F5]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Terms of Use
            </button>
          </div>

          <button
            type="button"
            onClick={onBackToRoom}
            className="font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[10.5px] tracking-[0.12em] text-[#57534E] uppercase transition-colors hover:text-[#1C1917] sm:min-h-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Room</span>
          </button>
        </div>

        {isPrivacy ? (
          <article className="museum-card p-5 sm:p-11">
            <h1 className="font-serif text-[2.25rem] leading-[1.08] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 max-w-[58ch] text-base leading-[1.82] text-[#57534E] sm:text-sm">
              FAYE BAUTISTA is a personal website operated by Faye Bautista. Your privacy is
              respected—this site is designed to be browsed freely without invasive tracking or
              account sign-ups.
            </p>

            <div className="mt-8 space-y-7 border-t border-[#1C1917]/10 pt-8 text-base leading-[1.82] text-[#57534E] sm:text-sm">
              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  1. Information We Collect
                </h2>
                <p className="mt-2">
                  This website does not require registration, does not run advertising pixels, and
                  does not sell or share personal visitor data with third-party data brokers.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  2. Messages &amp; Direct Contact
                </h2>
                <p className="mt-2">
                  When you use the contact form or email links on this site, your message opens
                  directly in your own email client addressed to{' '}
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="text-[#1C1917] underline decoration-[#1C1917]/30 underline-offset-4 hover:text-[#7C4A42]"
                  >
                    {CONTACT_DATA.email}
                  </a>
                  . Any information you choose to send by email is used solely to reply to your
                  inquiry.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  3. Local Browser Storage
                </h2>
                <p className="mt-2">
                  Lightweight browser storage (<code className="font-mono-index text-xs">localStorage</code>)
                  may be used exclusively on your own device to remember simple interface
                  preferences. This data stays in your browser and is never transmitted to an
                  external marketing server.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  4. External Websites &amp; Services
                </h2>
                <p className="mt-2">
                  This site links to external services including Calendly, Notion, Lovable,
                  Framer, and Cloudflare Pages. Once you leave this site, those platforms operate
                  under their own privacy policies and terms.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  5. Questions or Removal Requests
                </h2>
                <p className="mt-2">
                  For any privacy inquiry, credit update, or content removal request, email{' '}
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="text-[#1C1917] underline decoration-[#1C1917]/30 underline-offset-4 hover:text-[#7C4A42]"
                  >
                    {CONTACT_DATA.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </article>
        ) : (
          <article className="museum-card p-5 sm:p-11">
            <h1 className="font-serif text-[2.25rem] leading-[1.08] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
              Terms of Use
            </h1>
            <p className="mt-4 max-w-[58ch] text-base leading-[1.82] text-[#57534E] sm:text-sm">
              By accessing or browsing FAYE BAUTISTA, you agree to the following straightforward
              terms governing original creative work, portfolio documentation, and site usage.
            </p>

            <div className="mt-8 space-y-7 border-t border-[#1C1917]/10 pt-8 text-base leading-[1.82] text-[#57534E] sm:text-sm">
              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  1. Intellectual Property &amp; Copyright
                </h2>
                <p className="mt-2">
                  Unless otherwise credited, all original photography, personal writing, poetry,
                  prose, visual layouts, and case study copy published on this website are the
                  intellectual property of Faye Bautista. All rights are reserved.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  2. Permitted Use
                </h2>
                <p className="mt-2">
                  You may view and share links to this website for personal, informational, or
                  hiring evaluation purposes. You may not scrape, reproduce, redistribute, repost,
                  or commercially exploit any original photographs, artwork, or written pieces
                  without prior written permission.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  3. Portfolio, Client &amp; Academic Attribution
                </h2>
                <p className="mt-2">
                  Client names, project screenshots, and brand visuals shown in the My Work
                  section are displayed strictly to document completed professional work and
                  remain the property of their respective owners. Academic outputs shown in the
                  School section are independent portfolio presentations and are not officially
                  endorsed by Mapúa Malayan Digital College (MMDC).
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  4. Disclaimer
                </h2>
                <p className="mt-2">
                  This website and its linked builds are provided “as is” for informational and
                  portfolio presentation purposes without warranties of any kind.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-2xl font-normal text-[#1C1917]">
                  5. Contact
                </h2>
                <p className="mt-2">
                  For licensing permissions, attribution updates, or questions regarding these
                  terms, reach out to{' '}
                  <a
                    href={`mailto:${CONTACT_DATA.email}`}
                    className="text-[#1C1917] underline decoration-[#1C1917]/30 underline-offset-4 hover:text-[#7C4A42]"
                  >
                    {CONTACT_DATA.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </article>
        )}

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C1917]/12 pt-6 font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
          <span>© 2026 FAYE BAUTISTA</span>
          <button
            type="button"
            onClick={() => onSwitchSection('contact')}
            className="inline-flex min-h-[44px] cursor-pointer items-center text-[#1C1917] underline decoration-[#1C1917]/25 underline-offset-4 transition-colors hover:text-[#7C4A42] sm:min-h-0"
          >
            Contact
          </button>
        </footer>
      </div>
    </FullPageShell>
  );
}
