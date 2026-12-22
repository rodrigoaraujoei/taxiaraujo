import { container } from '@/components/ui'
import type { Definicoe } from '@/payload-types'

/**
 * "Sobre nós" from the CMS (Contactos e definições). Hidden when the text is empty.
 * Title and first paragraph on the left (sticky on desktop), the rest of the story on the right,
 * so the section uses the full width while each line stays short enough to read comfortably.
 */
export function About({ sobreNos }: { sobreNos: Definicoe['sobreNos'] }) {
  const paragraphs = (sobreNos?.texto ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
  if (!sobreNos?.titulo || paragraphs.length === 0) return null

  const [lead, ...rest] = paragraphs

  return (
    <section aria-labelledby="about-title" className="on-light">
      <div
        className={`${container} grid items-start gap-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}
      >
        <div className="max-w-xl lg:sticky lg:top-28">
          <h2 id="about-title" className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            {sobreNos.titulo}
          </h2>
          <p className="mt-6 font-display text-2xl leading-snug font-semibold text-balance">
            {lead}
          </p>
        </div>
        <div className="max-w-[68ch] lg:pt-2">
          {rest.map((p, i) => (
            <p key={p} className={`text-lg text-ink-soft ${i ? 'mt-5' : ''}`}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
