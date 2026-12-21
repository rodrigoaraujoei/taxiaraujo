/**
 * Shared button styles. Only transform animates (CLAUDE.md: never transition-all); colours
 * change instantly. Every button is at least 48px high (touch target).
 */
const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 whitespace-nowrap font-display text-base font-semibold transition-transform duration-200 ease-spring active:scale-[0.97]'

export const btn = {
  /** Azul Araújo with ink text (4.6:1): the main action, on dark or light. */
  primary: `${base} bg-brand text-ink hover:bg-white`,
  /** Outline on a dark background. */
  onDark: `${base} border-2 border-white text-white hover:bg-white hover:text-ink`,
  /** Solid ink, for light or blue backgrounds. */
  ink: `${base} bg-ink text-white hover:bg-brand-deep`,
  /** Outline on a light or blue background. */
  onLight: `${base} border-2 border-ink text-ink hover:bg-ink hover:text-white`,
}

/** Page width and side padding used by every section. */
export const container = 'mx-auto w-full max-w-6xl px-4 sm:px-6'
