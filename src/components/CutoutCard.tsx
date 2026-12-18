import { useId, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export type CutoutPastel = 'sky' | 'pink' | 'butter' | 'peach' | 'lavender';

export interface CutoutCardProps {
  /** Photograph URL to display in top frame and punch into mirrored bottom stars */
  image?: string;
  alt: string;
  /** Pastel backing color */
  pastel?: CutoutPastel;
  /** Star constellation pattern preset */
  pattern?: 'a' | 'b' | 'c';
  /** Micro index code shown left of [ cut out ] */
  indexCode?: string;
  /** Optional editorial title below the cutout diptych */
  title?: string;
  /** Optional concise 1-2 line caption */
  caption?: string;
  /** Optional secondary tag or year */
  meta?: string;
  /** Optional click handler to inspect or open the entry */
  onOpen?: () => void;
  className?: string;
  compact?: boolean;
}

const PASTEL_MAP: Record<
  CutoutPastel,
  { bg: string; ink: string; fallbackFrom: string; fallbackTo: string }
> = {
  sky: {
    bg: '#CDE8F5',
    ink: '#174E6B',
    fallbackFrom: '#455A68',
    fallbackTo: '#94AFC0',
  },
  pink: {
    bg: '#F9D8E4',
    ink: '#7B2547',
    fallbackFrom: '#5E3D4B',
    fallbackTo: '#B88497',
  },
  butter: {
    bg: '#F7F6B8',
    ink: '#5E5806',
    fallbackFrom: '#544E3D',
    fallbackTo: '#A69D7E',
  },
  peach: {
    bg: '#F7DDD0',
    ink: '#8C3820',
    fallbackFrom: '#5C4339',
    fallbackTo: '#BA8B77',
  },
  lavender: {
    bg: '#E5DCF7',
    ink: '#4A337D',
    fallbackFrom: '#4B4163',
    fallbackTo: '#998BB8',
  },
};

interface StarSpec {
  cx: number;
  cy: number;
  r: number;
  rot: number;
  hoverDx: number;
  hoverDy: number;
  hoverRot: number;
  swapDx: number;
  swapDy: number;
}

const STAR_PATTERNS: Record<'a' | 'b' | 'c', StarSpec[]> = {
  a: [
    { cx: 68, cy: 62, r: 17, rot: -10, hoverDx: -4, hoverDy: -5, hoverRot: -14, swapDx: 18, swapDy: 12 },
    { cx: 146, cy: 48, r: 11, rot: 14, hoverDx: 3, hoverDy: -6, hoverRot: 18, swapDx: -14, swapDy: 24 },
    { cx: 288, cy: 52, r: 18, rot: 8, hoverDx: 5, hoverDy: -4, hoverRot: 16, swapDx: -24, swapDy: 16 },
    { cx: 334, cy: 114, r: 14, rot: -16, hoverDx: 6, hoverDy: 3, hoverRot: -12, swapDx: -18, swapDy: -16 },
    { cx: 184, cy: 132, r: 13, rot: 5, hoverDx: -3, hoverDy: 4, hoverRot: 20, swapDx: 22, swapDy: -10 },
    { cx: 88, cy: 186, r: 16, rot: 18, hoverDx: -5, hoverDy: 5, hoverRot: -15, swapDx: 26, swapDy: -18 },
    { cx: 226, cy: 208, r: 12, rot: -8, hoverDx: 4, hoverDy: 6, hoverRot: 14, swapDx: -18, swapDy: -14 },
    { cx: 322, cy: 198, r: 16, rot: 11, hoverDx: 5, hoverDy: 5, hoverRot: -16, swapDx: -22, swapDy: 10 },
  ],
  b: [
    { cx: 64, cy: 56, r: 15, rot: 12, hoverDx: -5, hoverDy: -4, hoverRot: 15, swapDx: 20, swapDy: 16 },
    { cx: 192, cy: 44, r: 18, rot: -6, hoverDx: 0, hoverDy: -6, hoverRot: -18, swapDx: -12, swapDy: 22 },
    { cx: 326, cy: 68, r: 13, rot: 22, hoverDx: 6, hoverDy: -5, hoverRot: 14, swapDx: -20, swapDy: 14 },
    { cx: 118, cy: 130, r: 12, rot: -14, hoverDx: -4, hoverDy: 2, hoverRot: -16, swapDx: 16, swapDy: -14 },
    { cx: 266, cy: 128, r: 16, rot: 9, hoverDx: 4, hoverDy: -3, hoverRot: 16, swapDx: -22, swapDy: 18 },
    { cx: 74, cy: 210, r: 17, rot: -9, hoverDx: -6, hoverDy: 4, hoverRot: 18, swapDx: 24, swapDy: -18 },
    { cx: 196, cy: 200, r: 13, rot: 15, hoverDx: 2, hoverDy: 6, hoverRot: -12, swapDx: 14, swapDy: -16 },
    { cx: 332, cy: 206, r: 15, rot: -18, hoverDx: 5, hoverDy: 5, hoverRot: 16, swapDx: -24, swapDy: -12 },
  ],
  c: [
    { cx: 92, cy: 54, r: 18, rot: -8, hoverDx: -4, hoverDy: -5, hoverRot: -16, swapDx: 18, swapDy: 18 },
    { cx: 236, cy: 58, r: 13, rot: 16, hoverDx: 4, hoverDy: -5, hoverRot: 18, swapDx: -16, swapDy: 20 },
    { cx: 336, cy: 92, r: 16, rot: -12, hoverDx: 6, hoverDy: -2, hoverRot: -14, swapDx: -20, swapDy: 12 },
    { cx: 66, cy: 138, r: 13, rot: 20, hoverDx: -5, hoverDy: 3, hoverRot: 14, swapDx: 20, swapDy: -12 },
    { cx: 168, cy: 144, r: 15, rot: -4, hoverDx: -2, hoverDy: -4, hoverRot: -18, swapDx: 16, swapDy: 14 },
    { cx: 282, cy: 162, r: 12, rot: 12, hoverDx: 4, hoverDy: 4, hoverRot: 16, swapDx: -18, swapDy: -16 },
    { cx: 112, cy: 214, r: 15, rot: -15, hoverDx: -4, hoverDy: 5, hoverRot: 15, swapDx: 22, swapDy: -14 },
    { cx: 244, cy: 218, r: 17, rot: 8, hoverDx: 4, hoverDy: 5, hoverRot: -16, swapDx: -22, swapDy: -10 },
  ],
};

function makeFivePointStar(cx: number, cy: number, outerR: number, angleDeg = 0): string {
  const innerR = outerR * 0.43;
  const pts: string[] = [];
  const baseRad = ((angleDeg - 90) * Math.PI) / 180;
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const theta = baseRad + (i * Math.PI) / 5;
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

/**
 * Tearoom.world-inspired "[ cut out ]" interactive star-swap card.
 * Top panel: photograph with 5-point stars punched out revealing the pastel tone.
 * Bottom panel: solid pastel card with mirrored 5-point stars revealing matching photo slices.
 * Hover or click subtly shifts & pops the star constellation with smooth cubic-bezier easing.
 */
export function CutoutCard({
  image,
  alt,
  pastel = 'sky',
  pattern = 'a',
  indexCode,
  title,
  caption,
  meta,
  onOpen,
  className = '',
  compact = false,
}: CutoutCardProps) {
  const uid = useId().replace(/:/g, '');
  const maskId = `cutout-mask-${uid}`;
  const clipId = `cutout-clip-${uid}`;
  const gradId = `cutout-fallback-${uid}`;

  const [isHovered, setIsHovered] = useState(false);
  const [isPopped, setIsPopped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const palette = PASTEL_MAP[pastel];
  const stars = STAR_PATTERNS[pattern];
  const hasRealImage = Boolean(image) && !imgFailed;

  const getStarTransform = (s: StarSpec, bottom = false) => {
    const dir = bottom ? -1 : 1;
    let dx = 0;
    let dy = 0;
    let rot = 0;
    let scale = 1;

    if (isPopped) {
      dx += s.swapDx * 0.55 * dir;
      dy += s.swapDy * 0.55 * dir;
      rot += s.hoverRot * 1.15 * dir;
      scale = 1.1;
    } else if (isHovered) {
      dx += s.hoverDx * dir;
      dy += s.hoverDy * dir;
      rot += s.hoverRot * dir;
      scale = 1.12;
    }

    return `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${scale})`;
  };

  const handleToggleCutout = () => {
    setIsPopped((prev) => !prev);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group flex flex-col overflow-hidden rounded-[28px] border border-[#1E1C1A]/10 bg-[#FFFFFF] p-3 shadow-[0_18px_44px_-28px_rgba(30,28,26,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_58px_-26px_rgba(30,28,26,0.24)] ${className}`}
    >
      {/* Hidden preloader to cleanly catch broken image URLs */}
      {image && !imgFailed && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="hidden"
          onError={() => setImgFailed(true)}
        />
      )}

      {/* Top tearoom.world-style micro header bar */}
      <div className="mb-2 flex items-center justify-between gap-2 px-1">
        <span className="font-mono-index text-[10px] tracking-[0.1em] text-[#524B47] uppercase">
          {indexCode ?? '01 PHOTO'}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleToggleCutout();
          }}
          aria-pressed={isPopped}
          title="Click to shift star cutouts"
          className="font-mono-index cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-medium tracking-[0.06em] transition-colors hover:bg-[#FAF2EE]"
          style={{ color: palette.ink }}
        >
          {isPopped ? '[ re-punched ]' : '[ cut out ]'}
        </button>
      </div>

      {/* Stacked Photo + Mirrored Pastel Star Cutout Diptych */}
      <div
        onClick={() => {
          handleToggleCutout();
          if (onOpen) onOpen();
        }}
        role={onOpen ? 'button' : undefined}
        tabIndex={onOpen ? 0 : undefined}
        aria-label={onOpen ? `${title ?? alt} — open details` : alt}
        onKeyDown={(e) => {
          if (onOpen && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onOpen();
          }
        }}
        className={`overflow-hidden rounded-[20px] ring-1 ring-[#1E1C1A]/8 ${
          onOpen ? 'cursor-pointer' : 'cursor-pointer'
        }`}
      >
        {/* TOP HALF: Photograph with 5-point star holes revealing pastel tone */}
        <svg
          viewBox="0 0 400 260"
          role="img"
          aria-label={alt}
          className="block w-full select-none"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.fallbackFrom} />
              <stop offset="55%" stopColor={palette.fallbackTo} />
              <stop offset="100%" stopColor="#D6C6B8" />
            </linearGradient>

            <mask id={maskId}>
              <rect x="0" y="0" width="400" height="260" fill="#FFFFFF" />
              {stars.map((s, idx) => (
                <polygon
                  key={idx}
                  points={makeFivePointStar(s.cx, s.cy, s.r, s.rot)}
                  fill="#000000"
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transform: getStarTransform(s, false),
                    transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              ))}
            </mask>
          </defs>

          {/* Pastel color visible through punched stars */}
          <rect x="0" y="0" width="400" height="260" fill={palette.bg} />

          {/* Masked Photo Layer */}
          <g mask={`url(#${maskId})`}>
            {hasRealImage ? (
              <image
                href={image}
                x="0"
                y="0"
                width="400"
                height="260"
                preserveAspectRatio="xMidYMid slice"
              />
            ) : (
              <>
                <rect x="0" y="0" width="400" height="260" fill={`url(#${gradId})`} />
                <circle cx="115" cy="96" r="88" fill="#FFFFFF" opacity="0.16" />
                <circle cx="305" cy="186" r="105" fill="#1E1C1A" opacity="0.14" />
              </>
            )}
          </g>
        </svg>

        {/* Hairline paper seam */}
        <div className="h-[1px] w-full bg-[#1E1C1A]/10" aria-hidden="true" />

        {/* BOTTOM HALF: Pastel backing strip with mirrored stars revealing matching photo slices */}
        <svg
          viewBox="0 0 400 225"
          aria-hidden="true"
          className="block w-full select-none"
        >
          <defs>
            <clipPath id={clipId}>
              {stars.map((s, idx) => (
                <polygon
                  key={idx}
                  points={makeFivePointStar(s.cx, s.cy * 0.84 + 6, s.r, s.rot)}
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transform: getStarTransform(s, true),
                    transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              ))}
            </clipPath>
          </defs>

          {/* Solid Pastel Backing Card */}
          <rect x="0" y="0" width="400" height="225" fill={palette.bg} />

          {/* Mirrored Photo Slices inside the 5-point star cutouts */}
          <g clipPath={`url(#${clipId})`}>
            {hasRealImage ? (
              <image
                href={image}
                x="0"
                y="-18"
                width="400"
                height="260"
                preserveAspectRatio="xMidYMid slice"
              />
            ) : (
              <>
                <rect x="0" y="0" width="400" height="225" fill={`url(#${gradId})`} />
                <circle cx="115" cy="84" r="84" fill="#FFFFFF" opacity="0.2" />
              </>
            )}
          </g>

          {/* Whisper hairline outline on mirrored stars for crisp tactile paper-punch feel */}
          {stars.map((s, idx) => (
            <polygon
              key={`rim-${idx}`}
              points={makeFivePointStar(s.cx, s.cy * 0.84 + 6, s.r, s.rot)}
              fill="none"
              stroke="rgba(30, 28, 26, 0.14)"
              strokeWidth="0.9"
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center',
                transform: getStarTransform(s, true),
                transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          ))}
        </svg>
      </div>

      {/* Optional Editorial Caption & Open Trigger */}
      {(title || caption) && (
        <div
          className={`flex flex-1 flex-col justify-between px-1.5 ${
            compact ? 'pt-3 pb-0.5' : 'pt-4 pb-1'
          }`}
        >
          <div>
            {title && (
              <h3 className="font-serif text-[1.45rem] leading-[1.12] tracking-tight text-[#1E1C1A] transition-colors group-hover:text-[#A63324]">
                {title}
              </h3>
            )}
            {caption && (
              <p
                className={`mt-1.5 text-xs leading-relaxed text-[#524B47] ${
                  compact ? 'line-clamp-2' : 'line-clamp-2'
                }`}
              >
                {caption}
              </p>
            )}
          </div>

          {(meta || onOpen) && (
            <div className="mt-3.5 flex items-center justify-between border-t border-[#1E1C1A]/8 pt-2.5 text-[11px] text-[#524B47]">
              <span className="font-mono-index text-[10px] uppercase">{meta ?? ''}</span>
              {onOpen && (
                <button
                  type="button"
                  onClick={onOpen}
                  className="font-mono-index inline-flex cursor-pointer items-center gap-1 text-[10px] font-medium text-[#1E1C1A] uppercase transition-colors hover:text-[#D94E3B]"
                >
                  <span>Open</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
