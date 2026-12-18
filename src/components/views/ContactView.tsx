import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { CONTACT_DATA } from '../../data/exhibitionData';

export function ContactView() {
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
    <div className="space-y-8">
      <div>
        <p className="museum-caption text-[#B66D4C]">Reception Desk</p>
        <h2 className="mt-2 font-serif text-3xl leading-tight text-[#292824]">
          Have something in mind?{' '}
          <em className="italic text-[#B66D4C]">Let’s make sense of it.</em>
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#292824]/75">
          {CONTACT_DATA.availability}
        </p>
      </div>

      {/* One-Click Copyable Email Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-[#E6DCCE] bg-[#F6F1E8] px-5 py-4">
        <div>
          <p className="museum-caption text-[#85866D]">Direct Email</p>
          <a
            href={`mailto:${CONTACT_DATA.email}`}
            className="mt-1 block font-serif text-xl text-[#292824] transition-colors hover:text-[#B66D4C]"
          >
            {CONTACT_DATA.email}
          </a>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-[#292824]/25 bg-[#FFFCF6] px-3.5 py-2 text-xs font-medium text-[#292824] transition-colors hover:border-[#292824] hover:bg-[#292824] hover:text-[#FFFCF6] whitespace-nowrap shrink-0"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? 'Copied' : 'Copy Email'}</span>
        </button>
      </div>

      {/* Fast Inquiry Form */}
      <div className="border border-[#E6DCCE] bg-[#FFFCF6] p-6">
        {sent ? (
          <div className="space-y-4 py-2">
            <p className="museum-caption text-[#B66D4C]">Note Prepared</p>
            <h3 className="font-serif text-2xl text-[#292824]">Thank you, {name.trim()}.</h3>
            <p className="text-sm leading-relaxed text-[#292824]/80">
              Your inquiry regarding <span className="font-medium text-[#292824]">{scope}</span> is
              ready. You can also dispatch it directly via your mail client using the link below.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(
                  `Inquiry — ${scope}`,
                )}&body=${encodeURIComponent(`Hi Faye,\n\n${note}\n\nBest,\n${name} (${email})`)}`}
                className="inline-flex items-center gap-2 bg-[#292824] px-4 py-2.5 text-xs font-medium text-[#FFFCF6] transition-colors hover:bg-[#B66D4C] whitespace-nowrap shrink-0"
              >
                <span>Open in Email Client</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="cursor-pointer border border-[#292824]/20 px-4 py-2.5 text-xs font-medium text-[#292824] transition-colors hover:border-[#292824] whitespace-nowrap shrink-0"
              >
                Write Another Note
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <p className="museum-caption mb-2.5 text-[#85866D]">Topic</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Inquiry topic">
                {CONTACT_DATA.scopes.map((item) => {
                  const active = item === scope;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setScope(item)}
                      className={`cursor-pointer border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#292824] bg-[#292824] text-[#FFFCF6]'
                          : 'border-[#E6DCCE] bg-[#F6F1E8]/60 text-[#292824]/80 hover:border-[#B66D4C]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                  className="mt-1.5 w-full border border-[#E6DCCE] bg-[#F6F1E8]/50 px-3 py-2 text-sm text-[#292824] placeholder:text-[#292824]/35 focus:border-[#B66D4C] focus:bg-[#FFFCF6] focus:outline-none"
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
                  className="mt-1.5 w-full border border-[#E6DCCE] bg-[#F6F1E8]/50 px-3 py-2 text-sm text-[#292824] placeholder:text-[#292824]/35 focus:border-[#B66D4C] focus:bg-[#FFFCF6] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-note" className="museum-caption block text-[#85866D]">
                Brief Note
              </label>
              <textarea
                id="contact-note"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share what you are building, your timeline, or how I can help..."
                className="mt-1.5 w-full resize-none border border-[#E6DCCE] bg-[#F6F1E8]/50 px-3 py-2 text-sm text-[#292824] placeholder:text-[#292824]/35 focus:border-[#B66D4C] focus:bg-[#FFFCF6] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#B66D4C]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#292824] px-5 py-3 text-xs font-medium tracking-wider text-[#FFFCF6] uppercase transition-colors hover:bg-[#B66D4C] sm:w-auto"
            >
              <span>Send Inquiry</span>
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>

      {/* Direct Links */}
      <div className="border-t border-[#E6DCCE] pt-6">
        <p className="museum-caption text-[#85866D]">Direct Links</p>
        <div className="mt-3 divide-y divide-[#E6DCCE]">
          {CONTACT_DATA.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="group flex items-center justify-between py-3 text-sm transition-colors hover:text-[#B66D4C]"
            >
              <div>
                <span className="font-medium text-[#292824] group-hover:text-[#B66D4C]">
                  {link.label}
                </span>
                <span className="mx-2 text-[#292824]/35" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-[#292824]/60">{link.detail}</span>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#292824]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B66D4C]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
