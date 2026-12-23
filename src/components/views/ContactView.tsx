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
import { SquiggleAccent } from '../SquiggleAccent';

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
      <div className="mx-auto max-w-[1220px] px-4 pt-20 pb-28 sm:px-8 sm:pt-24">
        {/* Top Running Reception Header + Live Manila Time */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-2.5 font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#111111] uppercase">
          <span>ISSUE 01 · 05 / RECEPTION &amp; BOOKING</span>
          <span className="flex flex-wrap items-center gap-2.5 tabular-nums">
            <span className="text-[#2D3A8C]">MANILA · {manilaTime} (GMT+8)</span>
            <span aria-hidden="true" className="text-[#111111]/30">
              /
            </span>
            <span className="text-[#E02B7A]">{CONTACT_DATA.location}</span>
          </span>
        </div>

        {/* Oversized Editorial Reception Masthead */}
        <header className="mb-10 max-w-3xl">
          <div className="relative inline-block">
            <h1 className="font-serif text-5xl leading-[0.94] tracking-[-0.04em] text-[#111111] sm:text-6xl lg:text-[4.5rem]">
              Have something in mind?{' '}
              <em className="italic text-[#E02B7A]">Let’s make sense of it.</em>
            </h1>
            <SquiggleAccent variant="loop" color="#E02B7A" className="-mt-1.5 -ml-1 h-8 w-36 sm:w-44" />
          </div>

          <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[#42403C]">
            {CONTACT_DATA.availability}
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-9">
          {/* LEFT COLUMN: Direct Email, Calendly, Availability & Links */}
          <div className="space-y-6 lg:col-span-5">
            {/* Direct Email Airmail Slip */}
            <section className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[5px_5px_0_#111111] sm:p-8">
              <div className="flex items-center justify-between gap-2 border-b border-[#111111] pb-2.5">
                <p className="museum-caption text-[#111111]">01 · Direct Email</p>
                <span className="font-mono-index border border-[#C81D25] px-2 py-0.5 text-[9.5px] font-bold tracking-[0.12em] text-[#C81D25] uppercase">
                  AIRMAIL
                </span>
              </div>

              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="mt-4 block break-all font-serif text-2xl tracking-[-0.025em] text-[#111111] transition-colors hover:text-[#E02B7A] sm:text-[1.85rem]"
              >
                {CONTACT_DATA.email}
              </a>
              <p className="mt-1.5 font-mono-index text-[11px] text-[#42403C]">
                Secondary:{' '}
                <a
                  href={`mailto:${CONTACT_DATA.secondaryEmail}`}
                  className="underline decoration-[#111111]/40 underline-offset-4 transition-colors hover:text-[#E02B7A]"
                >
                  {CONTACT_DATA.secondaryEmail}
                </a>
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopyValue('email', CONTACT_DATA.email)}
                  className={`font-mono-index inline-flex cursor-pointer items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors ${
                    copiedKey === 'email'
                      ? 'bg-[#2D3A8C] border-[#2D3A8C]'
                      : 'bg-[#111111] hover:bg-[#E02B7A] hover:border-[#E02B7A]'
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
                  className="font-mono-index inline-flex items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-2 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
                >
                  <span>Compose</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </section>

            {/* Risograph Halftone-Framed Calendly Card */}
            <section className="riso-halftone-magenta rounded-[2px] border-[1.5px] border-[#111111] p-2.5 shadow-[5px_5px_0_#111111]">
              <div className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-[#111111]/20 pb-2.5">
                  <div className="flex items-center gap-2 text-[#E02B7A]">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span className="museum-caption">02 · Book a Conversation</span>
                  </div>
                  <span className="font-mono-index text-[10px] font-bold tracking-[0.1em] text-[#111111] uppercase">
                    CALENDLY
                  </span>
                </div>
                <h2 className="mt-3.5 font-serif text-3xl leading-[1.04] tracking-[-0.03em] text-[#111111]">
                  Schedule a 30-min Chat
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-[#42403C]">
                  {CONTACT_DATA.calendlyNote}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <a
                    href={CONTACT_DATA.calendlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-index inline-flex items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#E02B7A] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E02B7A]"
                  >
                    <span>Open Calendly</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyValue('calendly', CONTACT_DATA.calendlyUrl)}
                    className={`font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] px-3.5 py-2 text-[11px] font-medium uppercase transition-colors ${
                      copiedKey === 'calendly'
                        ? 'bg-[#2D3A8C] text-[#FFFFFF] border-[#2D3A8C]'
                        : 'bg-[#F6F4EF] text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]'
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

            {/* Availability, Timezone & Elsewhere Slips */}
            <section className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-6 shadow-[4px_4px_0_#111111] sm:p-7">
              <p className="museum-caption text-[#2D3A8C]">03 · Availability &amp; Timezone</p>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#111111]">
                <div className="flex items-start gap-3 border border-[#111111] bg-[#F6F4EF] px-4 py-3.5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#2D3A8C]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-[#111111]">{CONTACT_DATA.timezone}</p>
                      <span className="font-mono-index rounded-[2px] border border-[#111111] bg-[#FFFFFF] px-2 py-0.5 text-[10px] font-bold tabular-nums text-[#2D3A8C]">
                        {manilaTime} · GMT+8
                      </span>
                    </div>
                    <p className="mt-1 text-[#42403C]">{CONTACT_DATA.workingWindow}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border border-[#111111] bg-[#F6F4EF] px-4 py-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C81D25]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#111111]">Availability</p>
                    <p className="mt-0.5 text-[#42403C]">{CONTACT_DATA.engagementFormat}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t-[1.5px] border-[#111111] pt-5">
                <p className="museum-caption text-[#111111]">Elsewhere</p>
                <div className="mt-3 divide-y divide-[#111111]/15 border-y border-[#111111]">
                  {CONTACT_DATA.links.map((link) => {
                    const copyVal = link.href.replace(/^mailto:/, '');
                    const isCopied = copiedKey === link.label;
                    return (
                      <div
                        key={link.label}
                        className="flex items-center justify-between gap-3 py-3 transition-colors hover:bg-[#F6F4EF] sm:px-1.5"
                      >
                        <a
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="group min-w-0 flex-1"
                        >
                          <p className="flex items-center gap-1 text-sm font-medium text-[#111111] group-hover:text-[#E02B7A]">
                            <span>{link.label}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </p>
                          <p className="font-mono-index truncate text-[10.5px] text-[#42403C]">
                            {link.detail}
                          </p>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyValue(link.label, copyVal)}
                          aria-label={`Copy ${link.label}`}
                          className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[#111111] transition-colors ${
                            isCopied
                              ? 'bg-[#2D3A8C] text-[#FFFFFF] border-[#2D3A8C]'
                              : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]'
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

          {/* RIGHT COLUMN: Printed Zine Note-Slip Inquiry Form */}
          <section className="rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-7 shadow-[6px_6px_0_#111111] sm:p-10 lg:col-span-7 lg:p-11">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[#111111] pb-3.5">
              <span className="font-mono-index text-[10.5px] font-bold tracking-[0.12em] text-[#2D3A8C] uppercase">
                NOTE SLIP · DIRECT INQUIRY
              </span>
              <span className="font-script text-xl text-[#E02B7A]">no stiff forms here</span>
            </div>

            <h2 className="mt-5 font-serif text-4xl leading-[0.98] tracking-[-0.035em] text-[#111111]">
              Start a Conversation
            </h2>
            <p className="mt-2.5 max-w-[52ch] text-sm leading-relaxed text-[#42403C]">
              Share a quick outline of what you’re building, your timeline, or where you need
              operational and strategic leverage.
            </p>

            <div className="mt-8">
              {sent ? (
                <div className="space-y-4 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] p-7 shadow-[4px_4px_0_#2D3A8C]">
                  <span className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#2D3A8C] uppercase">
                    NOTE READY TO DISPATCH
                  </span>
                  <h3 className="font-serif text-3xl tracking-[-0.03em] text-[#111111]">
                    Thank you, {name.trim()}.
                  </h3>
                  <p className="max-w-[48ch] text-sm leading-relaxed text-[#42403C]">
                    Your inquiry regarding{' '}
                    <span className="font-semibold text-[#111111]">{scope}</span> is ready to send.
                    Open it directly in your email client below to dispatch.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(
                        `Inquiry — ${scope}`,
                      )}&body=${encodeURIComponent(
                        `Hi Faye,\n\n${note}\n\nBest,\n${name} (${email})`,
                      )}`}
                      className="font-mono-index inline-flex items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-5 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#E02B7A] transition-colors hover:bg-[#E02B7A]"
                    >
                      <span>Open in Email Client</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="font-mono-index cursor-pointer rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] px-4 py-2.5 text-[11px] font-medium text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <p className="museum-caption mb-3 text-[#111111]">Topic of Inquiry</p>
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
                            className={`font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border-[1.5px] border-[#111111] px-3.5 py-2 text-[11px] font-medium transition-all ${
                              active
                                ? 'bg-[#111111] text-[#FFFFFF] shadow-[3px_3px_0_#E02B7A]'
                                : 'bg-[#F6F4EF] text-[#111111] hover:bg-[#FFFFFF]'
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
                      <label htmlFor="contact-name" className="museum-caption block text-[#111111]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#42403C]/60 transition-colors focus:bg-[#FFFFFF] focus:border-[#2D3A8C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="museum-caption block text-[#111111]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="mt-2 w-full rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#42403C]/60 transition-colors focus:bg-[#FFFFFF] focus:border-[#2D3A8C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-note" className="museum-caption block text-[#111111]">
                      Brief Note
                    </label>
                    <textarea
                      id="contact-note"
                      rows={5}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Share what you are building, your timeline, or how I can help..."
                      className="mt-2 w-full resize-none rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#42403C]/60 transition-colors focus:bg-[#FFFFFF] focus:border-[#2D3A8C] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="border-[1.5px] border-[#C81D25] bg-[#F6F4EF] px-4 py-2.5 font-mono-index text-xs font-medium text-[#C81D25]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="font-mono-index inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-6 py-3.5 text-[11px] font-medium tracking-[0.1em] text-[#FFFFFF] uppercase shadow-[4px_4px_0_#E02B7A] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E02B7A] hover:shadow-[4px_4px_0_#111111] sm:w-auto"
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
