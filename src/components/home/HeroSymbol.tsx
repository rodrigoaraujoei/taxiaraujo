/**
 * The brand symbol, drawn inline so its parts can move: the ring draws itself clockwise,
 * then the arrowhead and the bolt pop in (CSS in globals.css, `.hero-ring-*`).
 * Paths are the same as brand_assets/logos/svg/simbolo-fundo-escuro.svg. Decorative: the
 * h1 next to it says "Táxi Araújo".
 */
export function HeroSymbol({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width="64"
      height="64"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g className="hero-ring">
        <path
          className="hero-ring-arc"
          pathLength={100}
          d="M50 14A36 36 0 1 1 24.5 24.5"
          fill="none"
          stroke="#2EA3C9"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          className="hero-ring-head"
          d="M34.4 14.6L33 33L16 16Z"
          fill="#2EA3C9"
          stroke="#2EA3C9"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>
      <path className="hero-bolt" d="M55 28L38 53H49L45 72L63 45H52Z" fill="#FFFFFF" />
    </svg>
  )
}
