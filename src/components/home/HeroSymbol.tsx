const RING_ARC = 'M50 14A36 36 0 1 1 24.5 24.5'
const RING_HEAD = 'M34.4 14.6L33 33L16 16Z'
/** Layers behind the face give the ring a real thickness when it turns (about 8px at 80px). */
const EDGE_LAYERS = [1, 2, 3, 4, 5, 6, 7, 8]

function Ring({ color, className }: { color: string; className?: string }) {
  return (
    <g className={className}>
      <path
        className="hero-ring-arc"
        pathLength={100}
        d={RING_ARC}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        className="hero-ring-head"
        d={RING_HEAD}
        fill={color}
        stroke={color}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </g>
  )
}

/**
 * The brand symbol, drawn inline so its parts can move: the ring draws itself clockwise, the
 * arrowhead and the bolt pop in, then the whole symbol turns once like a coin (CSS in
 * globals.css, `.hero-ring-*` and `.hero-coin*`). Paths are the same as
 * brand_assets/logos/svg/simbolo-fundo-escuro.svg. Decorative: the h1 next to it says
 * "Táxi Araújo".
 */
export function HeroSymbol({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`hero-coin-stage block ${className}`}>
      <span className="hero-coin relative block size-full">
        {EDGE_LAYERS.map((depth) => (
          <svg
            key={depth}
            viewBox="0 0 100 100"
            focusable="false"
            className="hero-coin-edge absolute inset-0 size-full"
            style={{ transform: `translateZ(-${depth}px)` }}
          >
            <g>
              <path
                d={RING_ARC}
                fill="none"
                stroke="#1B7A99"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d={RING_HEAD}
                fill="#1B7A99"
                stroke="#1B7A99"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        ))}
        <svg
          viewBox="0 0 100 100"
          width="64"
          height="64"
          focusable="false"
          className="absolute inset-0 size-full"
        >
          <Ring color="#2EA3C9" className="hero-ring" />
          <path className="hero-bolt" d="M55 28L38 53H49L45 72L63 45H52Z" fill="#FFFFFF" />
        </svg>
      </span>
    </span>
  )
}
