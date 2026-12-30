/** The umbrella from public/logo.svg, drawn large as artwork. */
export function Umbrella({ className }: { className?: string }) {
  return (
    <svg viewBox="2 2 60 56" className={className} aria-hidden="true" focusable="false">
      <path d="M32 33V51a6 6 0 0 1-12 0" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M32 4v6" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      <g data-canopy="">
        <path d="M4 36C4 20 16 8 32 8C22 15 21 26 21 36Q12.5 29 4 36Z" fill="#ff6b35" />
        <path d="M32 8C22 15 21 26 21 36Q32 28 43 36C43 26 42 15 32 8Z" fill="#ffc145" />
        <path d="M60 36C60 20 48 8 32 8C42 15 43 26 43 36Q51.5 29 60 36Z" fill="#ff6b35" />
      </g>
    </svg>
  );
}
