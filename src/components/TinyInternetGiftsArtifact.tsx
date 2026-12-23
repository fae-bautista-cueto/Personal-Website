import { useEffect, useState } from 'react';
import { ArrowUpRight, Instagram, Sparkles } from 'lucide-react';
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
 * Museum-framed cream/blush postcard & perforated postal ticket artifact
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
      <div className="rounded-[30px] bg-gradient-to-br from-[#F9D8E4]/70 via-[#FAF2EE] to-[#F7DDD0]/70 p-3 shadow-[0_20px_50px_-28px_rgba(30,28,26,0.22)] ring-1 ring-[#1E1C1A]/10">
        <div className="relative overflow-hidden rounded-[22px] border border-[#1E1C1A]/12 bg-[#FFFCF8] p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F9D8E4]/85 px-3 py-1 text-[10px] font-medium tracking-[0.08em] text-[#7B2547] uppercase">
              <span>PH ↔ FI · Featured Studio</span>
            </span>

            {/* Mini Serrated Postage Stamp */}
            <div
              aria-hidden="true"
              className="flex h-11 w-10 shrink-0 flex-col items-center justify-center rounded-[4px] border border-dashed border-[#D94E3B]/55 bg-[#F9D8E4]/45 text-center"
            >
              <span className="font-mono-index text-[8px] font-bold text-[#A63324]">POST</span>
              <span className="text-xs leading-none text-[#D94E3B]">★</span>
              <span className="font-mono-index text-[7px] text-[#7B2547]">01</span>
            </div>
          </div>

          <h3 className="mt-4 font-serif text-3xl leading-[1.06] text-[#1E1C1A]">
            {entry.title}
          </h3>
          <p className="font-mono-index mt-1.5 text-[10px] font-medium tracking-[0.06em] text-[#A63324] uppercase">
            {entry.subtitle || entry.tag}
          </p>

          <p className="mt-3 line-clamp-4 text-xs leading-[1.7] text-[#524B47]">
            {entry.excerpt}
          </p>

          <div className="mt-4 flex items-center justify-between rounded-[16px] border border-dashed border-[#1E1C1A]/14 bg-[#FAF2EE]/80 px-3.5 py-2 text-[10px]">
            <span className="font-mono-index tabular-nums text-[#1E1C1A]">
              MNL {manilaTime}
            </span>
            <span className="font-mono-index text-[#A63324]">PH ↔ FI</span>
            <span className="font-mono-index tabular-nums text-[#1E1C1A]">
              HEL {helsinkiTime}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#1E1C1A]/12 pt-3.5">
            {onOpenShowcase && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenShowcase();
                }}
                className="font-mono-index cursor-pointer text-[10px] font-medium text-[#7B2547] uppercase underline decoration-[#7B2547]/35 underline-offset-4 hover:text-[#1E1C1A]"
              >
                Inspect Showcase
              </button>
            )}
            <a
              href={storefrontUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-full bg-[#1E1C1A] px-3.5 py-1.5 text-[11px] font-medium text-[#FFFCF8] transition-colors hover:bg-[#D94E3B]"
            >
              <span>Visit Tiny Internet Gifts</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article
      aria-label="Featured Studio — Tiny Internet Gifts"
      className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#F9D8E4]/65 via-[#FAF2EE] to-[#F7DDD0]/60 p-3.5 shadow-[0_26px_68px_-32px_rgba(30,28,26,0.18)] ring-1 ring-[#1E1C1A]/10 sm:p-5"
    >
      {/* Subtle Gallery Mount Label */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2">
        <span className="font-mono-index inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.12em] text-[#7B2547] uppercase">
          <Sparkles className="h-3 w-3 text-[#D94E3B]" aria-hidden="true" />
          <span>[ Featured Studio Artifact · Framed Postcard &amp; Ticket ]</span>
        </span>
        <span className="font-mono-index text-[10px] tracking-[0.08em] text-[#524B47] uppercase">
          {TINY_INTERNET_GIFTS_HANDLE}
        </span>
      </div>

      {/* Inner Framed Cream Postcard / Perforated Ticket Sheet */}
      <div className="relative grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#1E1C1A]/12 bg-[#FFFCF8] shadow-[0_20px_50px_-28px_rgba(30,28,26,0.22)] lg:grid-cols-12">
        {/* Hairline Cream-Blush Inner Airmail Border Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[19px] border border-[#D94E3B]/14"
        />

        {/* LEFT 8 COLS: Main Postcard Face */}
        <div className="relative z-10 flex flex-col justify-between p-6 sm:p-9 lg:col-span-8 lg:p-10">
          <div>
            {/* Top Row: Tag Pill + Postage Stamp & Circular Postmark */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#F9D8E4] px-3.5 py-1 text-[10px] font-medium tracking-[0.08em] text-[#7B2547] uppercase">
                  {entry.subtitle || entry.tag}
                </span>
              </div>

              {/* Tactile Postage Stamp + Circular Cancellation Postmark */}
              <div className="relative flex items-center gap-2.5 select-none" aria-hidden="true">
                {/* Circular Cancellation Stamp */}
                <div className="hidden h-14 w-14 flex-col items-center justify-center rounded-full border border-[#1E1C1A]/25 text-center sm:flex">
                  <span className="font-mono-index text-[7px] font-semibold tracking-[0.12em] text-[#524B47] uppercase">
                    MNL↔HEL
                  </span>
                  <span className="my-0.5 h-[1px] w-8 bg-[#1E1C1A]/25" />
                  <span className="font-mono-index text-[7px] tracking-[0.08em] text-[#A63324] uppercase">
                    AIRMAIL
                  </span>
                </div>

                {/* Perforated Blush-Cream Postage Stamp */}
                <div className="relative flex h-[62px] w-[54px] flex-col items-center justify-between rounded-[4px] border-[1.5px] border-dashed border-[#D94E3B]/60 bg-gradient-to-b from-[#F9D8E4]/75 to-[#F7DDD0]/60 px-1.5 py-1.5 shadow-xs">
                  <span className="font-mono-index text-[7px] font-bold tracking-[0.12em] text-[#7B2547] uppercase">
                    TIG POST
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-[#D94E3B]"
                    fill="currentColor"
                  >
                    <path d="M12 2.5l2.3 5.4 5.9.5-4.5 3.9 1.4 5.8-5.1-3.1-5.1 3.1 1.4-5.8-4.5-3.9 5.9-.5L12 2.5z" />
                  </svg>
                  <span className="font-mono-index text-[7px] font-semibold text-[#8C3820]">
                    PH · FI
                  </span>
                </div>
              </div>
            </div>

            {/* Serif Display Title */}
            <div className="relative mt-4 inline-block">
              <h2
                className={`font-serif leading-[1.01] tracking-[-0.015em] text-[#1E1C1A] ${
                  isShowcase
                    ? 'text-5xl sm:text-6xl'
                    : 'text-4xl sm:text-5xl'
                }`}
              >
                {entry.title}
              </h2>
              <SquiggleAccent variant="underline" className="mt-1 h-3.5 w-36 sm:w-44" />
            </div>

            {/* Exact Studio Description */}
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.82] text-[#1E1C1A]/86 sm:text-base">
              {entry.excerpt}
            </p>
          </div>

          {/* Action Row: Storefront Link, Instagram Link, and Optional Showcase Opener */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-dashed border-[#1E1C1A]/12 pt-6">
            <a
              href={storefrontUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E1C1A] px-5 py-2.5 text-xs font-medium text-[#FFFCF8] shadow-[0_14px_30px_-14px_rgba(30,28,26,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#D94E3B]"
            >
              <span>Visit Tiny Internet Gifts</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#7B2547]/20 bg-[#F9D8E4]/65 px-4 py-2.5 text-xs font-medium text-[#7B2547] transition-all hover:-translate-y-0.5 hover:bg-[#1E1C1A] hover:text-[#FFFCF8]"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Instagram {TINY_INTERNET_GIFTS_HANDLE}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {onOpenShowcase && !isShowcase && (
              <button
                type="button"
                onClick={onOpenShowcase}
                className="font-mono-index ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1E1C1A]/12 bg-[#FFFFFF] px-4 py-2 text-[11px] font-medium text-[#1E1C1A] transition-colors hover:bg-[#FAF2EE] hover:text-[#A63324]"
              >
                <span>Open Showcase Entry</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* RIGHT 4 COLS: Perforated Dual-Timezone Ticket Stub */}
        <aside className="relative z-10 flex flex-col justify-between border-t border-dashed border-[#1E1C1A]/18 bg-[#FAF2EE]/75 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
          {/* Semicircular Ticket Perforation Notches on Desktop */}
          <span
            aria-hidden="true"
            className="hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#1E1C1A]/12 bg-[#FAF2EE] lg:absolute lg:top-0 lg:left-0 lg:block"
          />
          <span
            aria-hidden="true"
            className="hidden h-5 w-5 -translate-x-1/2 translate-y-1/2 rounded-full border border-[#1E1C1A]/12 bg-[#FAF2EE] lg:absolute lg:bottom-0 lg:left-0 lg:block"
          />

          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-index text-[10px] font-semibold tracking-[0.12em] text-[#8C3820] uppercase">
                Ticket Stub · No. 001
              </span>
              <span className="font-mono-index rounded-full bg-[#FFFCF8] px-2.5 py-0.5 text-[9px] font-medium text-[#524B47] ring-1 ring-[#1E1C1A]/10">
                WORLDWIDE
              </span>
            </div>

            {/* Live Dual-Timezone Postcard Strip (Manila ↔ Helsinki) */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-[18px] border border-[#1E1C1A]/10 bg-[#FFFCF8] p-3">
              <div className="border-r border-dashed border-[#1E1C1A]/14 pr-2">
                <p className="font-mono-index text-[9px] font-medium tracking-[0.08em] text-[#7B2547] uppercase">
                  Manila · PH
                </p>
                <p className="font-serif mt-0.5 text-2xl leading-none tabular-nums text-[#1E1C1A]">
                  {manilaTime}
                </p>
                <p className="font-mono-index mt-1 text-[9px] text-[#524B47]">UTC+8</p>
              </div>
              <div className="pl-2">
                <p className="font-mono-index text-[9px] font-medium tracking-[0.08em] text-[#174E6B] uppercase">
                  Helsinki · FI
                </p>
                <p className="font-serif mt-0.5 text-2xl leading-none tabular-nums text-[#1E1C1A]">
                  {helsinkiTime}
                </p>
                <p className="font-mono-index mt-1 text-[9px] text-[#524B47]">EET / EEST</p>
              </div>
            </div>

            {/* Studio Craft Formats */}
            <div className="mt-5">
              <p className="font-mono-index text-[9px] font-semibold tracking-[0.12em] text-[#524B47] uppercase">
                Studio Editions
              </p>
              <ul className="mt-2.5 divide-y divide-dashed divide-[#1E1C1A]/12 border-y border-dashed border-[#1E1C1A]/12 text-xs text-[#1E1C1A]">
                {formats.map((format, idx) => (
                  <li
                    key={format}
                    className="flex items-center justify-between gap-2 py-2"
                  >
                    <span className="font-medium">{format}</span>
                    <span className="font-mono-index text-[10px] tabular-nums text-[#A63324]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-2 text-[10px] text-[#524B47]">
            <span className="font-mono-index uppercase">Partners · Kids · Holidays</span>
            <span className="font-serif italic text-[#7B2547]">signed &amp; stamped</span>
          </div>
        </aside>
      </div>
    </article>
  );
}
