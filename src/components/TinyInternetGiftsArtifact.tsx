import { useEffect, useState } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import {
  TINY_INTERNET_GIFTS_HANDLE,
  TINY_INTERNET_GIFTS_INSTAGRAM_URL,
  TINY_INTERNET_GIFTS_URL,
  type SidequestEntry,
} from '../data/exhibitionData';
import { SquiggleAccent } from './SquiggleAccent';

interface TinyInternetGiftsArtifactProps {
  entry: SidequestEntry;
  variant?: 'card' | 'showcase' | 'compact';
  onOpenShowcase?: () => void;
}

function formatZoneClock(timeZone: string, date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '--:--';
  }
}

/**
 * Tactile risograph-printed postcard & perforated postal ticket artifact
 * for Tiny Internet Gifts (@tinyinternetgifts).
 */
export function TinyInternetGiftsArtifact({
  entry,
  variant = 'card',
  onOpenShowcase,
}: TinyInternetGiftsArtifactProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const manilaTime = formatZoneClock('Asia/Manila', now);
  const helsinkiTime = formatZoneClock('Europe/Helsinki', now);

  const storefrontUrl = entry.url || TINY_INTERNET_GIFTS_URL;
  const instagramUrl =
    entry.secondaryLinks?.find((l) => l.kind === 'instagram')?.href ||
    TINY_INTERNET_GIFTS_INSTAGRAM_URL;
  const formats = entry.studioFormats ?? [
    'Custom Mini-Websites',
    'Dual-Timezone Postcards',
    'Scratch-Off Countdowns',
    'Blocky Kid-Friendly Reveals',
  ];

  const isCompact = variant === 'compact';
  const isShowcase = variant === 'showcase';

  if (isCompact) {
    return (
      <div className="riso-halftone-magenta rounded-[2px] border-[1.5px] border-[#111111] p-2.5 shadow-[5px_5px_0_#111111]">
        <div className="relative flex min-h-[385px] flex-col justify-between overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-5 sm:min-h-[415px] sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-[#111111] pb-3">
              <div>
                <span className="font-mono-index block text-[10px] font-medium tracking-[0.12em] text-[#E02B7A] uppercase">
                  02 · FEATURED STUDIO
                </span>
                <span className="font-mono-index mt-0.5 block text-[10px] tracking-[0.08em] text-[#42403C] uppercase">
                  PH ↔ FI · {TINY_INTERNET_GIFTS_HANDLE}
                </span>
              </div>

              {/* Crisp Serrated Risograph Postage Stamp */}
              <div
                aria-hidden="true"
                className="flex h-12 w-11 shrink-0 flex-col items-center justify-center border border-dashed border-[#E02B7A] bg-[#F6F4EF] text-center"
              >
                <span className="font-mono-index text-[7.5px] font-bold tracking-[0.1em] text-[#111111]">
                  POST
                </span>
                <span className="text-xs leading-none text-[#E02B7A]">★</span>
                <span className="font-mono-index text-[7.5px] font-medium text-[#2D3A8C]">02</span>
              </div>
            </div>

            <h3 className="mt-4 font-serif text-4xl leading-[0.98] tracking-[-0.035em] text-[#111111]">
              {entry.title}
            </h3>
            <p className="font-mono-index mt-2 text-[10px] font-medium tracking-[0.06em] text-[#E02B7A] uppercase">
              {entry.subtitle || entry.tag}
            </p>

            <p className="mt-3 line-clamp-4 text-[13px] leading-[1.68] text-[#42403C]">
              {entry.excerpt}
            </p>
          </div>

          <div>
            <div className="mt-4 flex items-center justify-between border border-dashed border-[#111111] bg-[#F6F4EF] px-3 py-2 text-[10px]">
              <span className="font-mono-index font-medium tabular-nums text-[#111111]">
                MNL {manilaTime}
              </span>
              <span className="font-mono-index font-medium text-[#E02B7A]">PH ↔ FI</span>
              <span className="font-mono-index font-medium tabular-nums text-[#2D3A8C]">
                HEL {helsinkiTime}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/20 pt-3.5">
              {onOpenShowcase && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenShowcase();
                  }}
                  className="font-mono-index cursor-pointer text-[10px] font-medium tracking-[0.08em] text-[#111111] uppercase underline decoration-[#E02B7A] decoration-[1.5px] underline-offset-4 hover:text-[#E02B7A]"
                >
                  Open Showcase →
                </button>
              )}
              <a
                href={storefrontUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="font-mono-index inline-flex items-center gap-1 rounded-[2px] border border-[#111111] bg-[#111111] px-3 py-1.5 text-[10px] font-medium tracking-[0.06em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#E02B7A] hover:border-[#E02B7A]"
              >
                <span>Visit Storefront</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article
      aria-label="Featured Studio — Tiny Internet Gifts"
      className="riso-halftone-magenta relative overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] p-3 shadow-[6px_6px_0_#111111] sm:p-5"
    >
      {/* Printed Plate Running Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/30 pb-2 px-1">
        <span className="font-mono-index text-[10px] font-medium tracking-[0.14em] text-[#111111] uppercase">
          PLATE 02 / FRAMED POSTCARD &amp; POSTAL TICKET
        </span>
        <span className="font-mono-index text-[10px] font-medium tracking-[0.1em] text-[#E02B7A] uppercase">
          {TINY_INTERNET_GIFTS_HANDLE}
        </span>
      </div>

      {/* Inner Crisp Postcard / Perforated Ticket Sheet */}
      <div className="relative grid grid-cols-1 overflow-hidden rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] lg:grid-cols-12">
        {/* LEFT 8 COLS: Main Postcard Face */}
        <div className="relative z-10 flex flex-col justify-between p-6 sm:p-9 lg:col-span-8 lg:p-10">
          <div>
            {/* Top Row: Tag + Risograph Postage Stamp & Circular Cancellation Postmark */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <p className="font-mono-index border-b border-[#E02B7A] pb-1 text-[10.5px] font-medium tracking-[0.1em] text-[#E02B7A] uppercase">
                {entry.subtitle || entry.tag}
              </p>

              {/* Tactile Postage Stamp + Circular Cancellation Postmark */}
              <div className="relative flex items-center gap-3 select-none" aria-hidden="true">
                <div className="hidden h-14 w-14 flex-col items-center justify-center rounded-full border-[1.5px] border-[#2D3A8C] text-center sm:flex">
                  <span className="font-mono-index text-[7px] font-bold tracking-[0.12em] text-[#2D3A8C] uppercase">
                    MNL↔HEL
                  </span>
                  <span className="my-0.5 h-[1px] w-8 bg-[#2D3A8C]" />
                  <span className="font-mono-index text-[7px] font-medium tracking-[0.08em] text-[#C81D25] uppercase">
                    AIRMAIL
                  </span>
                </div>

                <div className="relative flex h-[64px] w-[56px] flex-col items-center justify-between border-[1.5px] border-dashed border-[#E02B7A] bg-[#F6F4EF] px-1.5 py-1.5 shadow-[2px_2px_0_#111111]">
                  <span className="font-mono-index text-[7px] font-bold tracking-[0.12em] text-[#111111] uppercase">
                    TIG POST
                  </span>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#E02B7A]" fill="currentColor">
                    <path d="M12 2.5l2.3 5.4 5.9.5-4.5 3.9 1.4 5.8-5.1-3.1-5.1 3.1 1.4-5.8-4.5-3.9 5.9-.5L12 2.5z" />
                  </svg>
                  <span className="font-mono-index text-[7px] font-bold text-[#2D3A8C]">
                    PH · FI
                  </span>
                </div>
              </div>
            </div>

            {/* Oversized Zine Serif Display Title */}
            <div className="relative mt-5 inline-block">
              <h2
                className={`font-serif leading-[0.95] tracking-[-0.04em] text-[#111111] ${
                  isShowcase ? 'text-5xl sm:text-6xl lg:text-[4.25rem]' : 'text-4xl sm:text-5xl'
                }`}
              >
                {entry.title}
              </h2>
              <SquiggleAccent variant="underline" color="#E02B7A" className="mt-1 h-3.5 w-36 sm:w-44" />
            </div>

            {/* Narrow Magazine-Column Description */}
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.75] text-[#111111]/88">
              {entry.excerpt}
            </p>
          </div>

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-dashed border-[#111111]/35 pt-6">
            <a
              href={storefrontUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono-index inline-flex items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#111111] px-5 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase shadow-[3px_3px_0_#E02B7A] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E02B7A] hover:shadow-[4px_4px_0_#111111]"
            >
              <span>Visit Tiny Internet Gifts</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono-index inline-flex items-center gap-2 rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-2.5 text-[11px] font-medium tracking-[0.06em] text-[#111111] uppercase transition-colors hover:bg-[#E02B7A] hover:text-[#FFFFFF]"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Instagram {TINY_INTERNET_GIFTS_HANDLE}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {onOpenShowcase && !isShowcase && (
              <button
                type="button"
                onClick={onOpenShowcase}
                className="font-mono-index ml-auto inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] text-[#111111] uppercase underline decoration-[#E02B7A] decoration-[1.5px] underline-offset-4 hover:text-[#E02B7A]"
              >
                <span>Open Showcase Entry</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* RIGHT 4 COLS: Perforated Dual-Timezone Ticket Stub */}
        <aside className="relative z-10 flex flex-col justify-between border-t-[1.5px] border-dashed border-[#111111] bg-[#F6F4EF] p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l-[1.5px]">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#111111] pb-2">
              <span className="font-mono-index text-[10px] font-bold tracking-[0.12em] text-[#111111] uppercase">
                TICKET STUB · NO. 001
              </span>
              <span className="font-mono-index text-[9.5px] font-medium tracking-[0.1em] text-[#2D3A8C] uppercase">
                WORLDWIDE
              </span>
            </div>

            {/* Live Dual-Timezone Postcard Strip (Manila ↔ Helsinki) */}
            <div className="mt-4 grid grid-cols-2 border-[1.5px] border-[#111111] bg-[#FFFFFF]">
              <div className="border-r border-dashed border-[#111111] p-3">
                <p className="font-mono-index text-[9px] font-medium tracking-[0.1em] text-[#E02B7A] uppercase">
                  Manila · PH
                </p>
                <p className="mt-1 font-serif text-3xl leading-none tracking-[-0.03em] tabular-nums text-[#111111]">
                  {manilaTime}
                </p>
                <p className="font-mono-index mt-1 text-[9px] text-[#42403C]">UTC+8</p>
              </div>
              <div className="p-3">
                <p className="font-mono-index text-[9px] font-medium tracking-[0.1em] text-[#2D3A8C] uppercase">
                  Helsinki · FI
                </p>
                <p className="mt-1 font-serif text-3xl leading-none tracking-[-0.03em] tabular-nums text-[#111111]">
                  {helsinkiTime}
                </p>
                <p className="font-mono-index mt-1 text-[9px] text-[#42403C]">EET / EEST</p>
              </div>
            </div>

            {/* Studio Craft Formats */}
            <div className="mt-5">
              <p className="font-mono-index text-[9.5px] font-bold tracking-[0.14em] text-[#42403C] uppercase">
                Studio Editions
              </p>
              <ul className="mt-2.5 divide-y divide-dashed divide-[#111111]/30 border-y border-[#111111] text-xs text-[#111111]">
                {formats.map((format, idx) => (
                  <li key={format} className="flex items-center justify-between gap-2 py-2">
                    <span className="font-medium">{format}</span>
                    <span className="font-mono-index text-[10px] font-medium tabular-nums text-[#E02B7A]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#111111]/20 pt-3 text-[10px] text-[#42403C]">
            <span className="font-mono-index tracking-[0.06em] uppercase">
              Partners · Kids · Holidays
            </span>
            <span className="font-script text-base text-[#E02B7A]">signed &amp; stamped</span>
          </div>
        </aside>
      </div>
    </article>
  );
}
