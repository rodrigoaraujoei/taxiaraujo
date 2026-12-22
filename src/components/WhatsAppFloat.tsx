import { getTranslations } from 'next-intl/server'

import { Icon } from '@/components/Icon'
import type { Locale } from '@/i18n/routing'
import { whatsappWithText } from '@/lib/site'

/**
 * WhatsApp button that stays in the corner of every page. A real link with a visible word
 * ("WhatsApp"); its accessible name says what it does. Below the header (z-40), so the mobile
 * menu covers it; not printed.
 */
export async function WhatsAppFloat({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale })
  return (
    <a
      href={whatsappWithText(t('home.whatsappDefault'))}
      aria-label={t('contact.floatLabel')}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex min-h-14 items-center gap-2 rounded-full bg-brand px-5 font-display font-bold text-ink shadow-floating transition-transform duration-200 ease-spring hover:-translate-y-0.5 hover:bg-white focus-visible:outline-ink active:scale-95 print:hidden sm:right-6 sm:bottom-6"
    >
      <Icon name="message" className="size-6" />
      <span>WhatsApp</span>
    </a>
  )
}
