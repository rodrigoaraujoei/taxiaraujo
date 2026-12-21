import { getTranslations } from 'next-intl/server'

import { Icon } from '@/components/Icon'
import { btn, container } from '@/components/ui'
import type { Locale } from '@/i18n/routing'
import { mailtoHref, site, telHref, whatsappWithText } from '@/lib/site'

/** Last call to action: phone, WhatsApp and email, with the opening hours from the CMS. */
export async function ContactBand({
  locale,
  horario,
  whatsappText,
}: {
  locale: Locale
  horario?: string | null
  whatsappText?: string | null
}) {
  const t = await getTranslations({ locale })

  return (
    <section aria-labelledby="contact-title" className="on-brand bg-brand text-ink">
      <div
        className={`${container} flex flex-col gap-8 py-14 sm:py-20 lg:flex-row lg:items-center lg:justify-between`}
      >
        <div className="max-w-xl">
          <h2 id="contact-title" className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            {t('home.contactHeading')}
          </h2>
          <p className="mt-4 text-lg">{t('home.contactText')}</p>
          {horario ? (
            <p className="mt-4 flex items-center gap-2 font-semibold">
              <Icon name="clock" />
              {horario}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
          <a href={telHref} className={btn.ink}>
            <Icon name="phone" />
            {t('cta.call')} {t('phone.display')}
          </a>
          <a
            href={whatsappWithText(whatsappText ?? t('home.whatsappDefault'))}
            className={btn.onLight}
          >
            <Icon name="message" />
            {t('cta.whatsapp')}
          </a>
          <a href={mailtoHref} className={btn.onLight}>
            <Icon name="mail" />
            <span className="sr-only">{t('cta.sendEmail')}: </span>
            {site.email}
          </a>
        </div>
      </div>
    </section>
  )
}
