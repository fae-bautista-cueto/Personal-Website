import { useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';

interface ExhibitImageProps {
  src?: string;
  alt: string;
  title: string;
  caption?: string;
  subtitle?: string;
  badge?: string;
  variant?: 'editorial' | 'certificate' | 'artifact';
  fit?: 'cover' | 'contain';
  loading?: 'lazy' | 'eager';
  smoothTransition?: boolean;
  className?: string;
}

export function ExhibitImage({
  src,
  alt,
  title,
  caption,
  subtitle,
  badge,
  variant = 'editorial',
  fit = 'cover',
  loading = 'lazy',
  smoothTransition = false,
  className = '',
}: ExhibitImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState<string | undefined>(undefined);

  useEffect(() => {
    setFailed(false);
    if (src && imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoadedSrc(src);
    }
  }, [src]);

  const isLoaded = !smoothTransition || loadedSrc === src;

  if (!src || failed) {
    if (variant === 'certificate') {
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFFFF] p-6 text-[#1E1C1A] ring-1 ring-inset ring-[#1E1C1A]/8 ${className}`}
          role="img"
          aria-label={alt}
        >
          {/* Crisp Un-tinted Print Plate with Whisper Iridescent Corner Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full border border-[#C3B1EE]/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -bottom-5 h-24 w-24 rounded-full border border-[#F3CBB8]/65"
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono-index inline-flex items-center gap-1.5 rounded-full bg-[#FAF2EE] px-3 py-1 text-[10px] font-bold tracking-wider text-[#9A3B20] uppercase">
              <Award className="h-3 w-3 text-[#DF6B4A]" aria-hidden="true" />
              <span>{caption || 'Verified Credential'}</span>
            </span>
            {badge && (
              <span className="font-mono-index text-[11px] font-bold tabular-nums text-[#543E8E]">
                {badge}
              </span>
            )}
          </div>

          <div className="relative z-10 my-auto py-4">
            <p className="font-serif text-xl leading-snug text-[#1E1C1A] sm:text-2xl">{title}</p>
            {subtitle && <p className="mt-1.5 text-xs text-[#524B47]">{subtitle}</p>}
          </div>

          <div className="font-mono-index relative z-10 flex items-center justify-between border-t border-[#1E1C1A]/8 pt-3 text-[10px] tracking-wider text-[#524B47] uppercase">
            <span>FAYE BAUTISTA</span>
            <span>CERT // ARCHIVE</span>
          </div>
        </div>
      );
    }

    if (variant === 'artifact') {
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFFFF] p-5 text-[#1E1C1A] ring-1 ring-inset ring-[#1E1C1A]/8 ${className}`}
          role="img"
          aria-label={alt}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#F7DDD0]/55 blur-md"
          />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="museum-caption text-[#524B47]">{caption || 'Studio Artifact'}</span>
            {badge && (
              <span className="font-mono-index rounded-full bg-[#FAF2EE] px-2.5 py-0.5 text-[10px] font-bold text-[#9A3B20]">
                {badge}
              </span>
            )}
          </div>
          <div className="relative z-10 my-auto py-3">
            <p className="font-serif text-lg leading-snug text-[#1E1C1A]">{title}</p>
            {subtitle && <p className="mt-1 text-xs text-[#524B47]">{subtitle}</p>}
          </div>
          <div className="relative z-10 flex items-center gap-1.5">
            <span className="h-1.5 w-9 rounded-full bg-[#DF6B4A]" aria-hidden="true" />
            <span className="h-1.5 w-4 rounded-full bg-[#C3B1EE]" aria-hidden="true" />
            <span className="h-1.5 w-2.5 rounded-full bg-[#F2B441]" aria-hidden="true" />
          </div>
        </div>
      );
    }

    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFFFF] p-8 text-[#1E1C1A] ring-1 ring-inset ring-[#1E1C1A]/8 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between border-b border-[#1E1C1A]/10 pb-3">
          <span className="museum-caption text-[#524B47]">{caption || 'Print Plate'}</span>
          <span className="museum-caption text-[#9A3B20]">F.B.</span>
        </div>
        <div className="my-auto py-6">
          <p className="font-serif text-2xl leading-snug text-[#1E1C1A] sm:text-3xl">{title}</p>
          {subtitle && <p className="mt-2 text-xs text-[#524B47]">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-14 rounded-full bg-[#DF6B4A]" aria-hidden="true" />
          <div className="h-1.5 w-5 rounded-full bg-[#9CD3F5]" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      decoding="async"
      loading={loading}
      onLoad={() => setLoadedSrc(src)}
      onError={() => setFailed(true)}
      className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${
        smoothTransition
          ? `transition-opacity duration-200 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`
          : ''
      } ${className}`}
    />
  );
}
