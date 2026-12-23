import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Globe,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { CONTACT_DATA, type SectionId } from '../../data/exhibitionData';
import { FullPageShell } from '../FullPageShell';
import { SquiggleAccent } from '../SquiggleAccent';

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
      <div className="mx-auto max-w-[1220px] px-5 pt-28 pb-28 sm:px-8 sm:pt-32">
        {/* Crisp Editorial Reception Header with Hand-Drawn Terracotta Squiggle */}
        <header className="mb-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F7DDD0] px-3.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#8C3820] uppercase">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>[ 05 · reception &amp; booking ]</span>
            </span>
            <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#CDE8F5] px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#174E6B] uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{CONTACT_DATA.location}</span>
            </span>
          </div>

          <div className="relative mt-4 inline-block">
            <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.015em] text-[#1E1C1A] sm:text-6xl lg:text-[4.25rem]">
              Have something in mind?{' '}
              <em className="italic text-[#A63324]">Let’s make sense of it.</em>
            </h1>
            <SquiggleAccent variant="loop" className="-mt-1.5 -ml-1 h-8 w-36 sm:w-44" />
          </div>

          <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#524B47]">
            {CONTACT_DATA.availability}
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-9">
          {/* LEFT COLUMN: Direct Email, Calendly Booking, Availability/Timezone & Links */}
          <div className="space-y-6 lg:col-span-5">
            {/* One-Click Copy Direct Email Zine Card */}
            <section className="rounded-[36px] bg-[#FFFDFB] p-7 shadow-[0_24px_60px_-28px_rgba(30,28,26,0.13)] ring-1 ring-[#1E1C1A]/6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <p className="museum-caption text-[#524B47]">Direct Email</p>
                <span className="font-mono-index rounded-full bg-[#FDE7DF] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-[#9A3B20] uppercase">
                  AIRMAIL
                </span>
              </div>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="mt-2.5 block break-all font-serif text-2xl text-[#1E1C1A] transition-colors hover:text-[#9A3B20] sm:text-[1.65rem]"
              >
                {CONTACT_DATA.email}
              </a>
              <p className="mt-1 text-xs text-[#524B47]">
                Secondary:{' '}
                <a
                  href={`mailto:${CONTACT_DATA.secondaryEmail}`}
                  className="underline decoration-[#1E1C1A]/25 underline-offset-2 transition-colors hover:text-[#9A3B20]"
                >
                  {CONTACT_DATA.secondaryEmail}
                </a>
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopyValue('email', CONTACT_DATA.email)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#FFFDFB] transition-colors ${
                    copiedKey === 'email'
                      ? 'bg-[#543E8E]'
                      : 'bg-[#1E1C1A] hover:bg-[#DF6B4A]'
                  }`}
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedKey === 'email' ? 'Email Copied' : 'Copy Email'}</span>
                </button>
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF2EE] px-4 py-2.5 text-xs font-medium text-[#1E1C1A] ring-1 ring-[#1E1C1A]/6 transition-colors hover:bg-[#F7DDD0]"
                >
                  <span>Compose</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </section>

            {/* Playful Iridescent-Framed Calendly Booking Card */}
            <section className="iridescent-halo rounded-[38px] p-1.5 shadow-[0_24px_60px_-28px_rgba(30,28,26,0.16)]">
              <div className="rounded-[33px] bg-[#FFFDFB]/96 p-7 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#7F4D00]">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span className="museum-caption">Book a Conversation</span>
                  </div>
                  <span className="zine-sticker font-mono-index rounded-full bg-[#FEF1D2] px-2.5 py-0.5 text-[10px] font-bold text-[#7F4D00] uppercase">
                    CALENDLY
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-2xl leading-snug text-[#1E1C1A]">
                  Schedule a 30-min Chat
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-[#524B47]">
                  {CONTACT_DATA.calendlyNote}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href={CONTACT_DATA.calendlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2.5 text-xs font-medium text-[#FFFDFB] transition-colors hover:bg-[#DF6B4A]"
                  >
                    <span>Open Calendly</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyValue('calendly', CONTACT_DATA.calendlyUrl)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium transition-colors ${
                      copiedKey === 'calendly'
                        ? 'bg-[#F0EAFC] text-[#543E8E]'
                        : 'bg-[#FAF2EE] text-[#1E1C1A] ring-1 ring-[#1E1C1A]/6 hover:bg-[#F7DDD0]'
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
            <section className="rounded-[34px] bg-[#FFFDFB] p-7 shadow-[0_22px_54px_-28px_rgba(30,28,26,0.12)] ring-1 ring-[#1E1C1A]/6">
              <p className="museum-caption text-[#524B47]">Availability &amp; Timezone</p>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#1E1C1A]">
                <div className="flex items-start gap-3 rounded-[22px] bg-[#E5F4FD]/60 px-4 py-3.5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#1C5A85]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#1E1C1A]">{CONTACT_DATA.timezone}</p>
                    <p className="mt-0.5 text-[#524B47]">{CONTACT_DATA.workingWindow}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-[22px] bg-[#FEF1D2]/65 px-4 py-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7F4D00]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#1E1C1A]">Availability</p>
                    <p className="mt-0.5 text-[#524B47]">{CONTACT_DATA.engagementFormat}</p>
                  </div>
                </div>
              </div>

              {/* Direct Channels */}
              <div className="mt-6 border-t border-[#1E1C1A]/8 pt-5">
                <p className="museum-caption text-[#524B47]">Elsewhere</p>
                <div className="mt-3 space-y-2">
                  {CONTACT_DATA.links.map((link) => {
                    const copyVal = link.href.replace(/^mailto:/, '');
                    const isCopied = copiedKey === link.label;
                    return (
                      <div
                        key={link.label}
                        className="flex items-center justify-between gap-3 rounded-[20px] bg-[#FAF2EE] px-4 py-3 transition-colors hover:bg-[#F7DDD0]/70"
                      >
                        <a
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="group min-w-0 flex-1"
                        >
                          <p className="flex items-center gap-1 text-sm font-medium text-[#1E1C1A]">
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                          </p>
                          <p className="truncate text-xs text-[#524B47]">{link.detail}</p>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyValue(link.label, copyVal)}
                          aria-label={`Copy ${link.label}`}
                          className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors ${
                            isCopied
                              ? 'bg-[#543E8E] text-[#FFFDFB]'
                              : 'bg-[#FFFDFB] text-[#1E1C1A] ring-1 ring-[#1E1C1A]/8 hover:bg-[#1E1C1A] hover:text-[#FFFDFB]'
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

          {/* RIGHT COLUMN: Spacious Curved Zine Note-Slip Inquiry Form */}
          <section className="rounded-[40px] bg-[#FFFDFB] p-7 shadow-[0_28px_72px_-30px_rgba(30,28,26,0.14)] ring-1 ring-[#1E1C1A]/6 sm:p-10 lg:col-span-7 lg:p-11">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="zine-sticker font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F0EAFC] px-3 py-1 text-[10px] font-bold tracking-[0.1em] text-[#543E8E] uppercase">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>NOTE SLIP · DIRECT INQUIRY</span>
              </span>
              <span className="font-script text-lg text-[#524B47]">no stiff forms here</span>
            </div>

            <h2 className="mt-4 font-serif text-3xl text-[#1E1C1A]">Start a Conversation</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#524B47]">
              Share a quick outline of what you’re building, your timeline, or where you need
              operational and strategic leverage.
            </p>

            <div className="mt-8">
              {sent ? (
                <div className="space-y-4 rounded-[30px] bg-[#FAF2EE] p-8 ring-1 ring-[#1E1C1A]/6">
                  <span className="zine-sticker font-mono-index inline-flex rounded-full bg-[#E5F4FD] px-3.5 py-1 text-[10px] font-bold tracking-[0.1em] text-[#1C5A85] uppercase">
                    NOTE READY TO SEND
                  </span>
                  <h3 className="font-serif text-3xl text-[#1E1C1A]">
                    Thank you, {name.trim()}.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1E1C1A]/84">
                    Your inquiry regarding{' '}
                    <span className="font-medium text-[#9A3B20]">{scope}</span> is ready to send.
                    Open it directly in your email client below to dispatch.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(
                        `Inquiry — ${scope}`,
                      )}&body=${encodeURIComponent(
                        `Hi Faye,\n\n${note}\n\nBest,\n${name} (${email})`,
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1E1C1A] px-6 py-3 text-xs font-medium text-[#FFFDFB] transition-colors hover:bg-[#DF6B4A]"
                    >
                      <span>Open in Email Client</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="cursor-pointer rounded-full bg-[#FFFDFB] px-5 py-3 text-xs font-medium text-[#1E1C1A] ring-1 ring-[#1E1C1A]/10 transition-colors hover:bg-[#F7DDD0]"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <p className="museum-caption mb-3 text-[#524B47]">Topic of Inquiry</p>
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
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                              active
                                ? 'zine-sticker bg-[#1E1C1A] text-[#FFFDFB]'
                                : 'bg-[#FAF2EE] text-[#1E1C1A]/82 hover:bg-[#F7DDD0]/75 hover:text-[#1E1C1A]'
                            }`}
                          >
                            {active && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-[#DF6B4A]"
                              />
                            )}
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="museum-caption block text-[#524B47]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-[22px] bg-[#FAF2EE] px-4 py-3.5 text-sm text-[#1E1C1A] placeholder:text-[#524B47]/55 ring-1 ring-[#1E1C1A]/6 transition-all focus:bg-[#FFFFFF] focus:ring-[#DF6B4A]/50 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="museum-caption block text-[#524B47]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="mt-2 w-full rounded-[22px] bg-[#FAF2EE] px-4 py-3.5 text-sm text-[#1E1C1A] placeholder:text-[#524B47]/55 ring-1 ring-[#1E1C1A]/6 transition-all focus:bg-[#FFFFFF] focus:ring-[#DF6B4A]/50 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-note" className="museum-caption block text-[#524B47]">
                      Brief Note
                    </label>
                    <textarea
                      id="contact-note"
                      rows={5}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Share what you are building, your timeline, or how I can help..."
                      className="mt-2 w-full resize-none rounded-[26px] bg-[#FAF2EE] px-4 py-4 text-sm text-[#1E1C1A] placeholder:text-[#524B47]/55 ring-1 ring-[#1E1C1A]/6 transition-all focus:bg-[#FFFFFF] focus:ring-[#DF6B4A]/50 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-2xl bg-[#FDE7DF] px-4 py-2.5 text-xs font-medium text-[#9A3B20]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1E1C1A] px-7 py-3.5 text-xs font-medium tracking-wider text-[#FFFDFB] uppercase shadow-[0_14px_30px_-14px_rgba(30,28,26,0.42)] transition-all hover:-translate-y-0.5 hover:bg-[#DF6B4A] sm:w-auto"
                  >
                    <span>Send Inquiry</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </section>
        </div>
      </div>
    </FullPageShell>
  );
}
