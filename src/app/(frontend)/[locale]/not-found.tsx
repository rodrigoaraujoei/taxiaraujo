import { useTranslations } from 'next-intl'

import { Link } from '@/i18n/navigation'

export default function NotFound() {
  const t = useTranslations('notFound')
  return (
    <section className="on-light mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <h1 className="text-4xl font-extrabold sm:text-5xl">{t('title')}</h1>
      <p className="mt-6">
        <Link
          href="/"
          className="font-semibold text-brand-deep underline underline-offset-4 hover:no-underline"
        >
          {t('back')}
        </Link>
      </p>
    </section>
  )
}
