import { useTranslations } from 'next-intl'

import { telHref } from '@/lib/site'

import { Icon } from './Icon'

/**
 * The most important action on every page. Text always includes the number.
 * Ink on Azul Araújo = 4.6:1. Only transform is animated (press feedback).
 */
export function CallButton({ className = '' }: { className?: string }) {
  const t = useTranslations()

  return (
    <a
      href={telHref}
      className={`inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-brand px-4 font-display text-[15px] font-semibold whitespace-nowrap text-ink transition-transform duration-150 ease-spring hover:bg-white active:scale-[0.97] sm:px-5 sm:text-base ${className}`}
    >
      <Icon name="phone" className="size-[18px]" />
      <span className="sr-only sm:not-sr-only">{t('cta.call')}</span>{' '}
      <span>{t('phone.display')}</span>
    </a>
  )
}
