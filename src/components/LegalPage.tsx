import { getFormatter, getTranslations } from 'next-intl/server'

import type { LegalDoc } from '@/content/legal/types'
import type { Locale } from '@/i18n/routing'

import { slugify } from '@/lib/slugify'

import { container } from './ui'

/** French: no-break space before : ; ! ? so they never start a line. */
const typo = (locale: Locale, s: string) =>
  locale === 'fr' ? s.replace(/ ([:;!?])/g, '\u00a0$1') : s

const link =
  'font-semibold text-brand-deep underline decoration-2 underline-offset-4 hover:text-ink focus-visible:text-ink'

/** Turns "[text](href)" into links; everything else stays plain text. */
function Rich({ text, locale }: { text: string; locale: Locale }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
        if (!m) return typo(locale, part)
        const [, label, href] = m
        return (
          <a key={i} href={href} className={link}>
            {label}
          </a>
        )
      })}
    </>
  )
}

export async function LegalPage({
  doc,
  locale,
  updated,
}: {
  doc: LegalDoc
  locale: Locale
  /** Date of the last review, YYYY-MM-DD. */
  updated: string
}) {
  const t = await getTranslations({ locale, namespace: 'legal' })
  const format = await getFormatter({ locale })
  const date = new Date(`${updated}T12:00:00Z`)

  const sections = doc.sections.map((section) => ({ ...section, id: slugify(section.heading) }))

  return (
    <article className="on-light">
      <div className={`${container} py-16 sm:py-24`}>
        <header className="max-w-[68ch]">
          <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{doc.title}</h1>
          <p className="mt-4 text-sm text-ink-soft">
            {t('updated')}{' '}
            <time dateTime={updated}>{format.dateTime(date, { dateStyle: 'long' })}</time>
          </p>
          {doc.intro.map((p, i) => (
            <p key={i} className="mt-6 text-lg leading-relaxed">
              <Rich text={p} locale={locale} />
            </p>
          ))}
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,68ch)_minmax(0,1fr)] lg:gap-16">
          {/* Contents: after the intro on phones, a sticky column on the right on desktop. */}
          <nav
            aria-labelledby="legal-toc"
            className="rounded-m bg-mist p-6 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:self-start"
          >
            <h2 id="legal-toc" className="text-base font-bold">
              {t('toc')}
            </h2>
            <ol className="mt-3 space-y-1 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex min-h-11 items-center text-ink underline-offset-4 hover:text-brand-deep hover:underline focus-visible:underline lg:min-h-9"
                  >
                    {typo(locale, section.heading)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="lg:col-start-1 lg:row-start-1">
            {sections.map((section, index) => (
              <section
                key={section.id}
                aria-labelledby={section.id}
                className={index ? 'mt-12' : undefined}
              >
                <h2 id={section.id} className="scroll-mt-28 text-2xl font-bold tracking-[-0.02em]">
                  {typo(locale, section.heading)}
                </h2>
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="mt-4 leading-relaxed">
                    <Rich text={p} locale={locale} />
                  </p>
                ))}
                {section.list ? (
                  <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed marker:text-brand-deep">
                    {section.list.map((item, i) => (
                      <li key={i}>
                        <Rich text={item} locale={locale} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
