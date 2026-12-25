import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Globe,
  Send,
} from 'lucide-react';
import { CONTACT_DATA, type SectionId } from '../../data/exhibitionData';
import { FullPageShell } from '../FullPageShell';
import { NextRoomFooter } from '../NextRoomFooter';

function formatManilaTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(date);
  } catch {
    return 'GMT+8';
  }
}

interface ContactViewProps {
  onBackToRoom: () => void;
  onSwitchSection: (sectionId: SectionId) => void;
  isExiting: boolean;
}

export function ContactView({ onBackToRoom, onSwitchSection, isExiting }: ContactViewProps) {
  const [scope, setScope] = useState(CONTACT_DATA.scopes[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [manilaTime, setManilaTime] = useState<string>(() => formatManilaTime(new Date()));

  useEffect(() => {
    const tick = () => setManilaTime(formatManilaTime(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyValue = async (key: string, value: string) => {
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !note.trim()) {
      setError('Please include your name, email address, and a short note.');
      return;
    }
    setError('');
    setSent(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setNote('');
    setError('');
    setSent(false);
  };

  return (
    <FullPageShell
      sectionId="contact"
      isExiting={isExiting}
      onBackToRoom={onBackToRoom}
      onSwitchSection={onSwitchSection}
    >
      <div className="mx-auto max-w-[1200px] px-4 pt-24 pb-28 sm:px-8 sm:pt-28">
        {/* Top Running Reception Header + Live Manila Time */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 pb-3.5 font-mono-index text-[10.5px] tracking-[0.14em] text-[#78716C] uppercase">
          <span>05 / Reception &amp; Booking</span>
          <span className="flex flex-wrap items-center gap-2.5 tabular-nums">
            <span className="text-[#395261]">Manila · {manilaTime} (GMT+8)</span>
            <span aria-hidden="true" className="text-[#1C1917]/25">
              ·
            </span>
            <span className="text-[#7C4A42]">{CONTACT_DATA.location}</span>
          </span>
        </div>

        {/* Refined Editorial Reception Masthead */}
        <header className="mb-11 max-w-3xl">
          <h1 className="font-serif text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl lg:text-[3.7rem]">
            Have something in mind?{' '}
            <em className="italic text-[#7C4A42]">Let’s make sense of it.</em>
          </h1>

          <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.8] text-[#57534E]">
            {CONTACT_DATA.availability}
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-9">
          {/* LEFT COLUMN: Direct Email, Calendly, Availability & Links */}
          <div className="space-y-6 lg:col-span-5">
            {/* Direct Email Correspondence Card */}
            <section className="museum-card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 border-b border-[#1C1917]/10 pb-3">
                <p className="museum-caption text-[#78716C]">01 · Direct Email</p>
                <span className="font-mono-index text-[9.5px] tracking-[0.14em] text-[#7C4A42] uppercase">
                  Correspondence
                </span>
              </div>

              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="font-serif mt-4 block break-all text-[1.7rem] leading-snug font-normal text-[#1C1917] transition-opacity hover:opacity-75 sm:text-[1.9rem]"
              >
                {CONTACT_DATA.email}
              </a>
              <p className="mt-2 font-mono-index text-[11px] text-[#78716C]">
                Secondary:{' '}
                <a
                  href={`mailto:${CONTACT_DATA.secondaryEmail}`}
                  className="text-[#57534E] underline decoration-[#7C4A42]/40 underline-offset-4 transition-colors hover:text-[#1C1917]"
                >
                  {CONTACT_DATA.secondaryEmail}
                </a>
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopyValue('email', CONTACT_DATA.email)}
                  className={`font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[10.5px] tracking-[0.12em] uppercase transition-all duration-200 ${
                    copiedKey === 'email'
                      ? 'border-[#3F5240]/30 bg-[#D9E2D5]/75 text-[#3F5240]'
                      : 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5] hover:opacity-88'
                  }`}
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedKey === 'email' ? 'copied ✓' : 'copy email'}</span>
                </button>
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2 text-[10.5px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 hover:bg-[#EDE9E1]/55"
                >
                  <span>Compose</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </section>

            {/* Soft Dusty-Blush Framed Calendly Card */}
            <section className="rounded-[12px] border border-[#1C1917]/12 bg-[#E8D6D1]/30 p-2.5">
              <div className="rounded-[8px] border border-[#1C1917]/10 bg-[#FAF8F5] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-[#1C1917]/10 pb-3">
                  <div className="flex items-center gap-2 text-[#7C4A42]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="museum-caption text-[#78716C]">02 · Book a Conversation</span>
                  </div>
                  <span className="font-mono-index text-[9.5px] tracking-[0.14em] text-[#7C4A42] uppercase">
                    Calendly
                  </span>
                </div>
                <h2 className="font-serif mt-4 text-[1.9rem] leading-tight font-normal text-[#1C1917]">
                  Schedule a 30-min Chat
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-[#57534E]">
                  {CONTACT_DATA.calendlyNote}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <a
                    href={CONTACT_DATA.calendlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-index inline-flex items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-4 py-2 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88"
                  >
                    <span>Open Calendly</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyValue('calendly', CONTACT_DATA.calendlyUrl)}
                    className={`font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-[10.5px] tracking-[0.1em] uppercase transition-colors ${
                      copiedKey === 'calendly'
                        ? 'border-[#3F5240]/30 bg-[#D9E2D5]/75 text-[#3F5240]'
                        : 'border-[#1C1917]/15 bg-[#FAF8F5] text-[#1C1917] hover:border-[#1C1917]/32'
                    }`}
                  >
                    {copiedKey === 'calendly' ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedKey === 'calendly' ? 'Link Copied' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Availability, Timezone & Elsewhere */}
            <section className="museum-card p-6 sm:p-7">
              <p className="museum-caption text-[#395261]">03 · Availability &amp; Timezone</p>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#57534E]">
                <div className="flex items-start gap-3 rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/40 px-4 py-3.5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#395261]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium text-[#1C1917]">{CONTACT_DATA.timezone}</p>
                      <span className="font-mono-index text-[10px] tabular-nums text-[#395261]">
                        {manilaTime} · GMT+8
                      </span>
                    </div>
                    <p className="mt-1 text-[#57534E]">{CONTACT_DATA.workingWindow}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-[8px] border border-[#1C1917]/10 bg-[#EDE9E1]/40 px-4 py-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7C4A42]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#1C1917]">Availability</p>
                    <p className="mt-0.5 text-[#57534E]">{CONTACT_DATA.engagementFormat}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#1C1917]/10 pt-5">
                <p className="museum-caption text-[#78716C]">Elsewhere</p>
                <div className="mt-3 divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10">
                  {CONTACT_DATA.links.map((link) => {
                    const copyVal = link.href.replace(/^mailto:/, '');
                    const isCopied = copiedKey === link.label;
                    return (
                      <div
                        key={link.label}
                        className="flex items-center justify-between gap-3 py-3 transition-colors hover:bg-[#EDE9E1]/35 sm:px-1.5"
                      >
                        <a
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="group min-w-0 flex-1"
                        >
                          <p className="flex items-center gap-1 text-sm font-medium text-[#1C1917] transition-opacity group-hover:opacity-75">
                            <span>{link.label}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-[#78716C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </p>
                          <p className="font-mono-index truncate text-[10.5px] text-[#78716C]">
                            {link.detail}
                          </p>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyValue(link.label, copyVal)}
                          aria-label={`Copy ${link.label}`}
                          className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                            isCopied
                              ? 'border-[#3F5240]/30 bg-[#D9E2D5]/75 text-[#3F5240]'
                              : 'border-[#1C1917]/14 bg-[#FAF8F5] text-[#57534E] hover:border-[#1C1917]/32 hover:text-[#1C1917]'
                          }`}
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Quiet Stationery Note-Slip Inquiry Form */}
          <section className="museum-card p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/10 pb-3.5">
              <span className="font-mono-index text-[10px] tracking-[0.16em] text-[#78716C] uppercase">
                Note Slip · Direct Inquiry
              </span>
              <span className="font-serif text-base italic text-[#7C4A42]">
                no stiff forms here
              </span>
            </div>

            <h2 className="font-serif mt-6 text-4xl leading-[1.08] font-normal tracking-[-0.015em] text-[#1C1917]">
              Start a Conversation
            </h2>
            <p className="mt-3 max-w-[54ch] text-sm leading-[1.78] text-[#57534E]">
              Share a quick outline of what you’re building, your timeline, or where you need
              operational and strategic leverage.
            </p>

            <div className="mt-8">
              {sent ? (
                <div className="space-y-4 rounded-[10px] border border-[#1C1917]/12 bg-[#EDE9E1]/45 p-7">
                  <p className="font-mono-index text-[10px] tracking-[0.14em] text-[#3F5240] uppercase">
                    Note Ready to Dispatch
                  </p>
                  <h3 className="font-serif text-3xl font-normal text-[#1C1917]">
                    Thank you, {name.trim()}.
                  </h3>
                  <p className="max-w-[48ch] text-sm leading-relaxed text-[#57534E]">
                    Your inquiry regarding{' '}
                    <span className="font-medium text-[#1C1917]">{scope}</span> is ready to send.
                    Open it directly in your email client below to dispatch.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(
                        `Inquiry — ${scope}`,
                      )}&body=${encodeURIComponent(
                        `Hi Faye,\n\n${note}\n\nBest,\n${name} (${email})`,
                      )}`}
                      className="font-mono-index inline-flex items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2.5 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88"
                    >
                      <span>Open in Email Client</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="font-mono-index cursor-pointer rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2.5 text-[10.5px] tracking-[0.12em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <p className="museum-caption mb-3 text-[#78716C]">Topic of Inquiry</p>
                    <div
                      className="flex flex-wrap gap-2"
                      role="radiogroup"
                      aria-label="Inquiry topic"
                    >
                      {CONTACT_DATA.scopes.map((item) => {
                        const active = item === scope;
                        return (
                          <button
                            key={item}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setScope(item)}
                            className={`font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[10.5px] tracking-[0.06em] transition-colors duration-200 ${
                              active
                                ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                                : 'border-[#1C1917]/14 bg-[#FAF8F5] text-[#57534E] hover:border-[#1C1917]/32 hover:text-[#1C1917]'
                            }`}
                          >
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="museum-caption block text-[#78716C]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-[8px] border border-[#1C1917]/14 bg-[#EDE9E1]/35 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#78716C]/70 transition-colors focus:border-[#1C1917]/40 focus:bg-[#FAF8F5] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="museum-caption block text-[#78716C]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="mt-2 w-full rounded-[8px] border border-[#1C1917]/14 bg-[#EDE9E1]/35 px-4 py-3 text-sm text-[#1C1917] placeholder:text-[#78716C]/70 transition-colors focus:border-[#1C1917]/40 focus:bg-[#FAF8F5] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-note" className="museum-caption block text-[#78716C]">
                      Brief Note
                    </label>
                    <textarea
                      id="contact-note"
                      rows={5}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Share what you are building, your timeline, or how I can help..."
                      className="mt-2 w-full resize-none rounded-[8px] border border-[#1C1917]/14 bg-[#EDE9E1]/35 px-4 py-3.5 text-sm text-[#1C1917] placeholder:text-[#78716C]/70 transition-colors focus:border-[#1C1917]/40 focus:bg-[#FAF8F5] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-[8px] border border-[#7C4A42]/25 bg-[#E8D6D1]/45 px-4 py-2.5 font-mono-index text-xs text-[#7C4A42]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="font-mono-index inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-6 py-3.5 text-[10.5px] tracking-[0.14em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88 sm:w-auto"
                  >
                    <span>Send Inquiry</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </section>
        </div>

        {/* Booklet Footer: Back to About Me / Return to 3D Room */}
        <NextRoomFooter
          currentSection="contact"
          onSwitchSection={onSwitchSection}
          onBackToRoom={onBackToRoom}
        />
      </div>
    </FullPageShell>
  );
}
