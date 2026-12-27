import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Award } from 'lucide-react';
import { useArtworkInspect } from './ArtworkInspectModal';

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
  inspectable?: boolean;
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
  inspectable = true,
  className = '',
}: ExhibitImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const { openInspect } = useArtworkInspect();
  const [failed, setFailed] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState<string | undefined>(undefined);

  useEffect(() => {
    setFailed(false);
    if (src && imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoadedSrc(src);
    }
  }, [src]);

  const isLoaded = !smoothTransition || loadedSrc === src;

  const handleInspectClick = (e: MouseEvent<HTMLImageElement>) => {
    if (!inspectable || !src || failed) return;
    e.stopPropagation();
    const rect = imgRef.current?.getBoundingClientRect();
    openInspect({
      src,
      alt,
      sourceRect: rect
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null,
    });
  };

  if (!src || failed) {
    if (variant === 'certificate') {
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FAF8F5] p-6 text-[#1C1917] ring-1 ring-inset ring-[#1C1917]/10 ${className}`}
          role="img"
          aria-label={alt}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full border border-[#D7E2E8]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -bottom-5 h-24 w-24 rounded-full border border-[#E8D6D1]"
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono-index inline-flex items-center gap-1.5 text-[10px] tracking-[0.14em] text-[#7C4A42] uppercase">
              <Award className="h-3 w-3" aria-hidden="true" />
              <span>{caption || 'Verified Credential'}</span>
            </span>
            {badge && (
              <span className="font-mono-index text-[10.5px] tabular-nums text-[#57534E]">
                {badge}
              </span>
            )}
          </div>

          <div className="relative z-10 my-auto py-4">
            <p className="font-serif text-xl leading-snug text-[#1C1917] sm:text-2xl">{title}</p>
            {subtitle && <p className="mt-1.5 text-xs text-[#57534E]">{subtitle}</p>}
          </div>

          <div className="font-mono-index relative z-10 flex items-center justify-between border-t border-[#1C1917]/10 pt-3 text-[10px] tracking-[0.12em] text-[#78716C] uppercase">
            <span>Faye Bautista</span>
            <span>Archive Plate</span>
          </div>
        </div>
      );
    }

    if (variant === 'artifact') {
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FAF8F5] p-5 text-[#1C1917] ring-1 ring-inset ring-[#1C1917]/10 ${className}`}
          role="img"
          aria-label={alt}
        >
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="museum-caption text-[#78716C]">{caption || 'Studio Artifact'}</span>
            {badge && (
              <span className="font-mono-index text-[10px] tracking-[0.1em] text-[#7C4A42]">
                {badge}
              </span>
            )}
          </div>
          <div className="relative z-10 my-auto py-3">
            <p className="font-serif text-xl leading-snug text-[#1C1917]">{title}</p>
            {subtitle && <p className="mt-1 text-xs text-[#57534E]">{subtitle}</p>}
          </div>
          <div className="relative z-10 flex items-center gap-1.5">
            <span className="h-1 w-8 rounded-full bg-[#E8D6D1]" aria-hidden="true" />
            <span className="h-1 w-4 rounded-full bg-[#D9E2D5]" aria-hidden="true" />
            <span className="h-1 w-2.5 rounded-full bg-[#D7E2E8]" aria-hidden="true" />
          </div>
        </div>
      );
    }

    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FAF8F5] p-8 text-[#1C1917] ring-1 ring-inset ring-[#1C1917]/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-3">
          <span className="museum-caption text-[#78716C]">{caption || 'Print Plate'}</span>
          <span className="museum-caption text-[#7C4A42]">F.B.</span>
        </div>
        <div className="my-auto py-6">
          <p className="font-serif text-2xl leading-snug text-[#1C1917] sm:text-3xl">{title}</p>
          {subtitle && <p className="mt-2 text-xs text-[#57534E]">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          <div className="h-1 w-12 rounded-full bg-[#E8D6D1]" aria-hidden="true" />
          <div className="h-1 w-5 rounded-full bg-[#D7E2E8]" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      draggable={false}
      referrerPolicy="no-referrer"
      decoding="async"
      loading={loading}
      onClick={handleInspectClick}
      onDragStart={(e) => e.preventDefault()}
      onLoad={() => setLoadedSrc(src)}
      onError={() => setFailed(true)}
      className={`h-full w-full select-none ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${
        inspectable ? 'cursor-zoom-in' : ''
      } ${
        smoothTransition
          ? `transition-opacity duration-200 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`
          : ''
      } ${className}`}
    />
  );
}
