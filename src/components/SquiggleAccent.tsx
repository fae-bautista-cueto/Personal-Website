interface SquiggleAccentProps {
  className?: string;
  variant?: 'loop' | 'underline';
}

/**
 * Single hand-drawn terracotta/red squiggle SVG (#D94E3B) inspired by Mobjournal.
 * Used sparingly near display headings as a signature editorial accent.
 */
export function SquiggleAccent({ className = '', variant = 'loop' }: SquiggleAccentProps) {
  if (variant === 'underline') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 180 26"
        fill="none"
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M3 16.5C28 9.5 52 21 82 14.5C108 8.8 142 6.5 177 12.5"
          stroke="#D94E3B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 44"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 4C18 14 27 25 22 33C17 40 4 38 6 30C9 21 31 24 54 30C84 37.5 120 39 156 26"
        stroke="#D94E3B"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
