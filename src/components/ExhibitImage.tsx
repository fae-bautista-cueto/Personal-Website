import { useState } from 'react';

interface ExhibitImageProps {
  src?: string;
  alt: string;
  title: string;
  caption?: string;
  className?: string;
}

export function ExhibitImage({ src, alt, title, caption, className = '' }: ExhibitImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between bg-[#EAE0D0] p-8 text-[#292824] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between border-b border-[#292824]/15 pb-3">
          <span className="museum-caption text-[#85866D]">{caption || 'Archival Plate'}</span>
          <span className="museum-caption text-[#B66D4C]">F.B.</span>
        </div>
        <div className="my-auto py-8">
          <p className="font-serif text-2xl leading-snug text-[#292824] sm:text-3xl">{title}</p>
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#292824]/15 pt-4 text-xs text-[#292824]/70">
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#85866D]">Format</span>
              <span>Editorial Deck</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#85866D]">Structure</span>
              <span>28 Modular Plates</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#85866D]">Voice</span>
              <span>Narrative System</span>
            </div>
          </div>
        </div>
        <div className="h-1.5 w-16 bg-[#B66D4C]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
      loading="lazy"
    />
  );
}
