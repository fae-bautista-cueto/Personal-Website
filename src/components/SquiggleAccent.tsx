interface SquiggleAccentProps {
  className?: string;
  variant?: 'loop' | 'underline';
  color?: string;
}

/**
 * Hand-drawn risograph ink scribble SVG used sparingly as a zine annotation accent.
 * Defaults to Zine Magenta (#E02B7A); supports Crimson Ink (#C81D25) or Cobalt (#2D3A8C).
 */
export function SquiggleAccent({
  className = '',
  variant = 'loop',
  color = '#E02B7A',
}: SquiggleAccentProps) {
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
          stroke={color}
          strokeWidth="2.1"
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
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
