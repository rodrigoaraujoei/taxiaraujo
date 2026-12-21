/** Temporary page body for Fase 1: the real content arrives in Fases 3 to 6. */
export function PagePlaceholder({ title, phase }: { title: string; phase: string }) {
  return (
    <section className="on-light mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
      <p className="mt-4 text-ink-soft">[TODO: {phase}]</p>
    </section>
  )
}
