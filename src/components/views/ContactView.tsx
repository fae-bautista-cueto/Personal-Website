import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import {
  CONTACT_DATA,
  type LegalPageId,
  type SectionId,
} from '../../data/exhibitionData';
import { FullPageShell } from '../FullPageShell';
import { NextRoomFooter } from '../NextRoomFooter';

interface ContactViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  onOpenLegal: (page: LegalPageId) => void;
  isExiting: boolean;
}

export function ContactView({
  onBackToRoom,
  onSwitchSection,
  onOpenLegal,
  isExiting,
}: ContactViewProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Hello from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Faye,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`,
    );
    window.location.href = `mailto:${CONTACT_DATA.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <FullPageShell
      sectionId="contact"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
    >
      <div className="mx-auto max-w-[960px] px-4 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] sm:px-8 sm:pt-28 sm:pb-24">
        {/* Top Running Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 pb-3.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] uppercase sm:mb-10">
          <span>05 / Contact</span>
          <span>{CONTACT_DATA.location}</span>
        </div>

        {/* Calm Editorial Header */}
        <header className="max-w-xl">
          <h1 className="font-serif text-[2.75rem] leading-[1.04] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-6xl">
            Say <em className="italic text-[#7C4A42]">hello.</em>
          </h1>
          <p className="mt-4 text-base leading-[1.78] text-[#57534E] sm:text-[15px]">
            {CONTACT_DATA.availability}
          </p>
        </header>

        {/* Simplified Two-Column Contact Layout */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Direct Email, One Call Link & Quiet Details */}
          <div className="space-y-9 lg:col-span-5">
            <div>
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                Email
              </p>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="font-serif mt-2 block text-[1.35rem] leading-snug text-[#1C1917] transition-colors hover:text-[#7C4A42] break-all sm:text-[1.65rem]"
              >
                {CONTACT_DATA.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono-index mt-1 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-[10.5px] tracking-[0.12em] text-[#57534E] uppercase underline decoration-[#1C1917]/25 underline-offset-4 transition-colors hover:text-[#1C1917] sm:mt-3 sm:min-h-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#3F5240]" aria-hidden="true" />
                    <span className="text-[#3F5240]">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>

            <div className="border-t border-[#1C1917]/12 pt-7">
              <p className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                Introductory Call
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#57534E] sm:text-sm">
                Prefer to talk live? Book a 30-minute call directly.
              </p>
              <a
                href={CONTACT_DATA.calendlyUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-index mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-[10.5px] tracking-[0.12em] text-[#1C1917] uppercase underline decoration-[#7C4A42]/55 underline-offset-4 transition-colors hover:text-[#7C4A42] sm:mt-3 sm:min-h-0"
              >
                <span>Schedule on Calendly</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <dl className="space-y-4 border-t border-[#1C1917]/12 pt-7 text-base sm:text-sm">
              <div>
                <dt className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
                  Time Zones
                </dt>
                <dd className="mt-1 leading-relaxed text-[#57534E]">
                  {CONTACT_DATA.timezone} · {CONTACT_DATA.workingWindow}
                </dd>
              </div>
              <div>
                <dt className="font-mono-index text-[10px] tracking-[0.14em] text-[#78716C] uppercase">
                  Backup Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${CONTACT_DATA.secondaryEmail}`}
                    className="text-[#57534E] underline decoration-[#1C1917]/20 underline-offset-4 transition-colors hover:text-[#1C1917]"
                  >
                    {CONTACT_DATA.secondaryEmail}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Clean Single-CTA Note Form */}
          <div className="lg:col-span-7">
            <div className="museum-card p-5 sm:p-9">
              <h2 className="font-serif text-[1.75rem] font-normal tracking-[-0.015em] text-[#1C1917] sm:text-3xl">
                Send a note
              </h2>
              <p className="mt-1.5 text-base text-[#57534E] sm:text-sm">
                Share what you’re working on and how I can help.
              </p>

              {sent ? (
                <div className="mt-7 rounded-[10px] border border-[#1C1917]/12 bg-[#D9E2D5]/45 p-5 sm:p-6">
                  <p className="font-serif text-2xl font-normal text-[#1C1917]">
                    Draft opened in your email client.
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#57534E] sm:text-sm">
                    If it didn’t open automatically, email{' '}
                    <a
                      href={`mailto:${CONTACT_DATA.email}`}
                      className="text-[#1C1917] underline underline-offset-4 break-all"
                    >
                      {CONTACT_DATA.email}
                    </a>{' '}
                    directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="font-mono-index mt-3 inline-flex min-h-[44px] cursor-pointer items-center text-[10.5px] tracking-[0.12em] text-[#1C1917] uppercase underline decoration-[#1C1917]/35 underline-offset-4 transition-colors hover:text-[#7C4A42] sm:mt-5 sm:min-h-0"
                  >
                    Write another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5 sm:mt-7">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="font-mono-index block text-[10px] tracking-[0.14em] text-[#78716C] uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 min-h-[44px] w-full rounded-[8px] border border-[#1C1917]/15 bg-[#EDE9E1]/35 px-4 py-2.5 text-base text-[#1C1917] placeholder:text-[#78716C]/70 focus:border-[#1C1917]/45 focus:bg-[#FAF8F5] focus:outline-none sm:text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="font-mono-index block text-[10px] tracking-[0.14em] text-[#78716C] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 min-h-[44px] w-full rounded-[8px] border border-[#1C1917]/15 bg-[#EDE9E1]/35 px-4 py-2.5 text-base text-[#1C1917] placeholder:text-[#78716C]/70 focus:border-[#1C1917]/45 focus:bg-[#FAF8F5] focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="font-mono-index block text-[10px] tracking-[0.14em] text-[#78716C] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Role, project scope, or timeline..."
                      className="mt-1.5 w-full resize-none rounded-[8px] border border-[#1C1917]/15 bg-[#EDE9E1]/35 px-4 py-3 text-base leading-relaxed text-[#1C1917] placeholder:text-[#78716C]/70 focus:border-[#1C1917]/45 focus:bg-[#FAF8F5] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="font-mono-index inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-6 py-2.5 text-[10.5px] tracking-[0.14em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 sm:w-auto"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <NextRoomFooter
          currentSection="contact"
          onSwitchSection={onSwitchSection}
          onBackToRoom={onBackToRoom}
          onOpenLegal={onOpenLegal}
        />
      </div>
    </FullPageShell>
  );
}
