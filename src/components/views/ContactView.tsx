import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { CONTACT_DATA } from '../../data/exhibitionData';

interface ContactViewProps {
  onBackToRoom: () => void;
  isExiting: boolean;
}

export function ContactView({ onBackToRoom, isExiting }: ContactViewProps) {
  const [scope, setScope] = useState(CONTACT_DATA.scopes[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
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
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Contact — Reception Glass Card"
      onClick={onBackToRoom}
      className={`fixed inset-x-0 top-14 bottom-0 z-30 flex items-center justify-center bg-[#292824]/14 p-3 transition-opacity duration-200 sm:p-6 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Compact Centered Reception Glass Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-full w-full max-w-[520px] flex-col overflow-hidden border border-[#292824]/18 bg-[#FFFCF6]/86 backdrop-blur-md shadow-[0_28px_72px_-24px_rgba(41,40,36,0.34)] transition-all duration-200 ${
          isExiting ? 'translate-y-3 scale-[0.975] opacity-0' : 'animate-facet-rise'
        }`}
      >
        {/* Top Reception Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#292824]/12 bg-[#F6F1E8]/75 px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onBackToRoom}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#292824] transition-colors hover:text-[#B66D4C] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Room</span>
          </button>

          <span className="museum-caption text-[#85866D]">05 · Reception Desk</span>
        </div>

        {/* Compact Scrollable Card Interior */}
        <div className="drawer-scroll flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          <div>
            <h2 className="font-serif text-[1.75rem] leading-[1.15] text-[#292824]">
              Have something in mind?{' '}
              <em className="italic text-[#B66D4C]">Let’s make sense of it.</em>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#292824]/75">
              {CONTACT_DATA.availability}
            </p>
          </div>

          {/* One-Click Copyable Direct Email Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border border-[#292824]/12 bg-[#F6F1E8]/75 px-4 py-3">
            <div className="min-w-0">
              <p className="museum-caption text-[#85866D]">Direct Email</p>
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="mt-0.5 block truncate font-serif text-lg text-[#292824] transition-colors hover:text-[#B66D4C]"
              >
                {CONTACT_DATA.email}
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#292824]/25 bg-[#FFFCF6]/90 px-3 py-1.5 text-xs font-medium text-[#292824] transition-colors hover:border-[#292824] hover:bg-[#292824] hover:text-[#FFFCF6] whitespace-nowrap shrink-0"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>

          {/* Short Inquiry Form */}
          <div className="border border-[#292824]/12 bg-[#FFFCF6]/70 p-4 sm:p-5">
            {sent ? (
              <div className="space-y-3.5 py-1">
                <p className="museum-caption text-[#B66D4C]">Note Prepared</p>
                <h3 className="font-serif text-2xl text-[#292824]">Thank you, {name.trim()}.</h3>
                <p className="text-xs leading-relaxed text-[#292824]/80">
                  Your inquiry regarding <span className="font-medium text-[#292824]">{scope}</span>{' '}
                  is ready. Dispatch it directly through your mail client using the link below.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={`mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(
                      `Inquiry — ${scope}`,
                    )}&body=${encodeURIComponent(
                      `Hi Faye,\n\n${note}\n\nBest,\n${name} (${email})`,
                    )}`}
                    className="inline-flex items-center gap-1.5 bg-[#292824] px-3.5 py-2 text-xs font-medium text-[#FFFCF6] transition-colors hover:bg-[#B66D4C] whitespace-nowrap shrink-0"
                  >
                    <span>Open in Email Client</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="cursor-pointer border border-[#292824]/20 bg-[#FFFCF6] px-3.5 py-2 text-xs font-medium text-[#292824] transition-colors hover:border-[#292824] whitespace-nowrap shrink-0"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <div>
                  <p className="museum-caption mb-2 text-[#85866D]">Topic</p>
                  <div
                    className="grid grid-cols-1 gap-1.5 sm:grid-cols-2"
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
                          className={`cursor-pointer border px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors ${
                            active
                              ? 'border-[#292824] bg-[#292824] text-[#FFFCF6]'
                              : 'border-[#292824]/12 bg-[#F6F1E8]/65 text-[#292824]/80 hover:border-[#B66D4C]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="museum-caption block text-[#85866D]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1 w-full border border-[#292824]/15 bg-[#FFFCF6]/85 px-3 py-1.5 text-sm text-[#292824] placeholder:text-[#292824]/35 focus:border-[#B66D4C] focus:bg-[#FFFCF6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="museum-caption block text-[#85866D]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.com"
                      className="mt-1 w-full border border-[#292824]/15 bg-[#FFFCF6]/85 px-3 py-1.5 text-sm text-[#292824] placeholder:text-[#292824]/35 focus:border-[#B66D4C] focus:bg-[#FFFCF6] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-note" className="museum-caption block text-[#85866D]">
                    Brief Note
                  </label>
                  <textarea
                    id="contact-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share what you are building, your timeline, or how I can help..."
                    className="mt-1 w-full resize-none border border-[#292824]/15 bg-[#FFFCF6]/85 px-3 py-1.5 text-sm text-[#292824] placeholder:text-[#292824]/35 focus:border-[#B66D4C] focus:bg-[#FFFCF6] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#B66D4C]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#292824] px-4 py-2.5 text-xs font-medium tracking-wider text-[#FFFCF6] uppercase transition-colors hover:bg-[#B66D4C]"
                >
                  <span>Send Inquiry</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* Direct Links Strip */}
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-[#292824]/12 pt-4">
            <span className="museum-caption text-[#85866D]">Direct Links</span>
            <div className="flex flex-wrap items-center gap-4">
              {CONTACT_DATA.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group inline-flex items-center gap-1 text-xs font-medium text-[#292824] transition-colors hover:text-[#B66D4C]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#292824]/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B66D4C]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
