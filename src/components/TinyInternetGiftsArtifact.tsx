import { useEffect, useState } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import {
  TINY_INTERNET_GIFTS_HANDLE,
  TINY_INTERNET_GIFTS_INSTAGRAM_URL,
  TINY_INTERNET_GIFTS_URL,
  type SidequestEntry,
} from '../data/exhibitionData';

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
 * Tactile museum postcard & perforated postal ticket artifact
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
      <div className="rounded-[12px] border border-[#1C1917]/14 bg-[#E8D6D1]/35 p-2.5 shadow-[0_14px_36px_rgba(28,25,23,0.08)]">
        <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[8px] border border-[#1C1917]/10 bg-[#FAF8F5] p-6 sm:min-h-[420px] sm:p-7">
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-[#1C1917]/10 pb-3.5">
              <div>
                <span className="font-mono-index text-[10px] tracking-[0.14em] text-[#7C4A42] uppercase">
                  02 · Featured Studio
                </span>
                <span className="font-mono-index mt-1 block text-[10px] tracking-[0.08em] text-[#78716C] uppercase">
                  PH ↔ FI · {TINY_INTERNET_GIFTS_HANDLE}
                </span>
              </div>

              {/* Delicate Archival Postage Stamp */}
              <div
                aria-hidden="true"
                className="flex h-12 w-11 shrink-0 rotate-2 flex-col items-center justify-center rounded-[3px] border border-dashed border-[#1C1917]/22 bg-[#EFE7CE]/65 text-center"
              >
                <span className="font-mono-index text-[7px] tracking-[0.12em] text-[#6B5B35]">
                  POST
                </span>
                <span className="text-[11px] leading-none text-[#7C4A42]">✦</span>
                <span className="font-mono-index text-[7px] text-[#57534E]">02</span>
              </div>
            </div>

            <h3 className="font-serif mt-5 text-[2.25rem] leading-[1.06] font-normal tracking-[-0.015em] text-[#1C1917] sm:text-[2.5rem]">
              {entry.title}
            </h3>
            <p className="font-mono-index mt-2 text-[10px] tracking-[0.12em] text-[#7C4A42] uppercase">
              {entry.subtitle || entry.tag}
            </p>

            <p className="mt-3.5 line-clamp-4 text-[13.5px] leading-[1.72] text-[#57534E]">
              {entry.excerpt}
            </p>
          </div>

          <div>
            <div className="mt-4 flex items-center justify-between rounded-[6px] border border-dashed border-[#1C1917]/16 bg-[#EDE9E1]/50 px-3.5 py-2 text-[10px]">
              <span className="font-mono-index tabular-nums text-[#1C1917]">
                MNL {manilaTime}
              </span>
              <span className="font-mono-index tracking-[0.1em] text-[#7C4A42]">PH ↔ FI</span>
              <span className="font-mono-index tabular-nums text-[#395261]">
                HEL {helsinkiTime}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1C1917]/10 pt-3.5">
              {onOpenShowcase && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenShowcase();
                  }}
                  className="font-mono-index cursor-pointer text-[10px] tracking-[0.12em] text-[#1C1917] uppercase underline decoration-[#7C4A42]/45 underline-offset-4 transition-colors hover:text-[#7C4A42]"
                >
                  Open Showcase →
                </button>
              )}
              <a
                href={storefrontUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="font-mono-index inline-flex items-center gap-1 rounded-full border border-[#1C1917] bg-[#1C1917] px-3.5 py-1.5 text-[10px] tracking-[0.1em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88"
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
      className="relative overflow-hidden rounded-[12px] border border-[#1C1917]/12 bg-[#E8D6D1]/32 p-3.5 shadow-[0_8px_28px_rgba(28,25,23,0.05)] sm:p-5"
    >
      {/* Printed Plate Running Header */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1917]/12 px-1 pb-2.5">
        <span className="font-mono-index text-[10px] tracking-[0.14em] text-[#57534E] uppercase">
          Plate 02 · Framed Postcard &amp; Postal Ticket
        </span>
        <span className="font-mono-index text-[10px] tracking-[0.12em] text-[#7C4A42]">
          {TINY_INTERNET_GIFTS_HANDLE}
        </span>
      </div>

      {/* Inner Alabaster Postcard / Perforated Ticket Sheet */}
      <div className="relative grid grid-cols-1 overflow-hidden rounded-[8px] border border-[#1C1917]/10 bg-[#FAF8F5] lg:grid-cols-12">
        {/* LEFT 8 COLS: Main Postcard Face */}
        <div className="relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:col-span-8 lg:p-11">
          <div>
            {/* Top Row: Tag + Postage Stamp & Circular Cancellation Postmark */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <p className="font-mono-index border-b border-[#7C4A42]/35 pb-1 text-[10px] tracking-[0.14em] text-[#7C4A42] uppercase">
                {entry.subtitle || entry.tag}
              </p>

              {/* Delicate Postage Stamp + Circular Cancellation Postmark */}
              <div className="relative flex items-center gap-3 select-none" aria-hidden="true">
                <div className="hidden h-14 w-14 flex-col items-center justify-center rounded-full border border-[#395261]/35 text-center sm:flex">
                  <span className="font-mono-index text-[7px] tracking-[0.12em] text-[#395261] uppercase">
                    MNL↔HEL
                  </span>
                  <span className="my-0.5 h-[1px] w-7 bg-[#395261]/35" />
                  <span className="font-mono-index text-[7px] tracking-[0.1em] text-[#7C4A42] uppercase">
                    AIRMAIL
                  </span>
                </div>

                <div className="relative flex h-[62px] w-[54px] rotate-2 flex-col items-center justify-between rounded-[3px] border border-dashed border-[#1C1917]/24 bg-[#EFE7CE]/65 px-1.5 py-1.5">
                  <span className="font-mono-index text-[6.5px] tracking-[0.1em] text-[#6B5B35] uppercase">
                    TIG POST
                  </span>
                  <span className="text-sm leading-none text-[#7C4A42]">✦</span>
                  <span className="font-mono-index text-[6.5px] text-[#57534E]">PH · FI</span>
                </div>
              </div>
            </div>

            {/* Refined Editorial Title */}
            <h2
              className={`font-serif mt-6 leading-[1.04] font-normal tracking-[-0.02em] text-[#1C1917] ${
                isShowcase ? 'text-4xl sm:text-5xl lg:text-[3.6rem]' : 'text-3xl sm:text-4xl'
              }`}
            >
              {entry.title}
            </h2>

            {/* Comfortable Reading Description */}
            <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.8] text-[#57534E]">
              {entry.excerpt}
            </p>
          </div>

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#1C1917]/10 pt-6">
            <a
              href={storefrontUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono-index inline-flex items-center gap-2 rounded-full border border-[#1C1917] bg-[#1C1917] px-5 py-2.5 text-[10.5px] tracking-[0.12em] text-[#FAF8F5] uppercase transition-opacity hover:opacity-88"
            >
              <span>Visit Tiny Internet Gifts</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono-index inline-flex items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#FAF8F5] px-4 py-2.5 text-[10.5px] tracking-[0.1em] text-[#1C1917] uppercase transition-colors hover:border-[#1C1917]/32 hover:bg-[#EDE9E1]/55"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Instagram {TINY_INTERNET_GIFTS_HANDLE}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {onOpenShowcase && !isShowcase && (
              <button
                type="button"
                onClick={onOpenShowcase}
                className="font-mono-index ml-auto inline-flex cursor-pointer items-center gap-1.5 text-[10.5px] tracking-[0.12em] text-[#1C1917] uppercase underline decoration-[#7C4A42]/45 underline-offset-4 transition-colors hover:text-[#7C4A42]"
              >
                <span>Open Showcase Entry</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* RIGHT 4 COLS: Perforated Dual-Timezone Ticket Stub */}
        <aside className="relative z-10 flex flex-col justify-between border-t border-dashed border-[#1C1917]/18 bg-[#EDE9E1]/45 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#1C1917]/10 pb-2.5">
              <span className="font-mono-index text-[10px] tracking-[0.14em] text-[#57534E] uppercase">
                Ticket Stub · No. 001
              </span>
              <span className="font-mono-index text-[9.5px] tracking-[0.12em] text-[#395261] uppercase">
                Worldwide
              </span>
            </div>

            {/* Live Dual-Timezone Postcard Strip (Manila ↔ Helsinki) */}
            <div className="mt-4 grid grid-cols-2 rounded-[8px] border border-[#1C1917]/10 bg-[#FAF8F5]">
              <div className="border-r border-dashed border-[#1C1917]/14 p-3.5">
                <p className="font-mono-index text-[9px] tracking-[0.12em] text-[#7C4A42] uppercase">
                  Manila · PH
                </p>
                <p className="font-serif mt-1.5 text-[1.85rem] leading-none font-normal tabular-nums text-[#1C1917]">
                  {manilaTime}
                </p>
                <p className="font-mono-index mt-1.5 text-[9px] text-[#78716C]">UTC+8</p>
              </div>
              <div className="p-3.5">
                <p className="font-mono-index text-[9px] tracking-[0.12em] text-[#395261] uppercase">
                  Helsinki · FI
                </p>
                <p className="font-serif mt-1.5 text-[1.85rem] leading-none font-normal tabular-nums text-[#1C1917]">
                  {helsinkiTime}
                </p>
                <p className="font-mono-index mt-1.5 text-[9px] text-[#78716C]">EET / EEST</p>
              </div>
            </div>

            {/* Studio Craft Formats */}
            <div className="mt-5">
              <p className="font-mono-index text-[9.5px] tracking-[0.14em] text-[#78716C] uppercase">
                Studio Editions
              </p>
              <ul className="mt-2.5 divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10 text-xs text-[#1C1917]">
                {formats.map((format, idx) => (
                  <li key={format} className="flex items-center justify-between gap-2 py-2.5">
                    <span className="font-normal text-[#57534E]">{format}</span>
                    <span className="font-mono-index text-[10px] tabular-nums text-[#7C4A42]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#1C1917]/10 pt-3 text-[10px] text-[#78716C]">
            <span className="font-mono-index tracking-[0.1em] uppercase">
              Partners · Kids · Holidays
            </span>
            <span className="font-serif text-sm italic text-[#7C4A42]">signed &amp; stamped</span>
          </div>
        </aside>
      </div>
    </article>
  );
}
