import { Icon } from '@/components/Icon'
import { Reveal } from '@/components/Reveal'
import { ServiceIcon } from '@/components/ServiceIcon'
import { Link } from '@/i18n/navigation'
import type { Servico } from '@/payload-types'

/**
 * Services as a two-column list separated by rules (not a row of identical cards).
 * The whole row is one link; its name is the service title.
 */
export function ServiceList({
  servicos,
  headingLevel = 'h3',
}: {
  servicos: Servico[]
  headingLevel?: 'h2' | 'h3'
}) {
  const Heading = headingLevel
  return (
    <ul className="grid gap-x-12 sm:grid-cols-2">
      {servicos.map((s, i) => (
        <li key={s.id} className="border-t border-line">
          <Reveal delay={(i % 2) * 0.08}>
            <Link
              href={{ pathname: '/servicos/[slug]', params: { slug: s.slug ?? '' } }}
              className="group flex gap-5 rounded-s py-7"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mist text-brand-deep">
                <ServiceIcon icone={s.icone} className="size-6" />
              </span>
              <span className="min-w-0">
                <Heading className="flex items-center gap-2 text-xl font-bold group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                  {s.titulo}
                  <Icon
                    name="arrowRight"
                    className="size-5 shrink-0 text-brand-deep transition-transform duration-200 ease-spring group-hover:translate-x-1"
                  />
                </Heading>
                <span className="mt-2 block text-ink-soft">{s.resumo}</span>
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
