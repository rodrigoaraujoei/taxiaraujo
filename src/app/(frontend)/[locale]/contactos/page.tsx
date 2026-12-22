import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import QRCode from 'qrcode'

import { ContactForm } from '@/components/contact/ContactForm'
import { Icon, type IconName } from '@/components/Icon'
import { container } from '@/components/ui'
import type { Locale } from '@/i18n/routing'
import { getDefinicoes, getServicos } from '@/lib/cms'
import { pageMetadata } from '@/lib/seo'
import { mailtoHref, site, telHref, whatsappWithText } from '@/lib/site'

type Props = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })
  return pageMetadata(locale, '/contactos', {
    title: t('pages.contact'),
    description: t('contact.intro'),
  })
}

function Row({
  icon,
  label,
  children,
}: {
  icon: IconName
  label: string
  children: React.ReactNode
}) {
  return (
    // A <dl> may only hold <div> groups of <dt>/<dd>, so the icon sits inside the <dt>.
    <div className="relative min-h-21 border-t border-line py-5 pl-15">
      <dt className="text-sm font-semibold text-ink-soft">
        <span className="absolute top-5 left-0 grid size-11 place-items-center rounded-full bg-mist text-brand-deep">
          <Icon name={icon} className="size-5" />
        </span>
        {label}
      </dt>
      <dd className="mt-0.5 min-w-0">{children}</dd>
    </div>
  )
}

const link =
  'inline-flex min-h-11 items-center font-display text-lg font-bold break-all text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand-deep'

export default async function ContactPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale })

  const [definicoes, servicos] = await Promise.all([getDefinicoes(locale), getServicos(locale)])
  const whatsapp = whatsappWithText(t('home.whatsappDefault'))
  const qr = await QRCode.toString(whatsapp, {
    type: 'svg',
    margin: 0,
    errorCorrectionLevel: 'M',
    color: { dark: '#342e2c', light: '#ffffff' },
  })
  const phoneDisplay = t('phone.display')

  return (
    <section aria-labelledby="page-title" className="on-light">
      <div className={`${container} pt-12 pb-16 sm:pt-16 sm:pb-24`}>
        <h1 id="page-title" className="text-5xl font-extrabold tracking-[-0.03em] sm:text-6xl">
          {t('pages.contact')}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">{t('contact.intro')}</p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
          <div>
            <h2 className="text-2xl font-bold">{t('contact.directHeading')}</h2>
            <dl className="mt-4 border-b border-line">
              <Row icon="phone" label={t('contact.phone')}>
                <a href={telHref} className={link}>
                  {phoneDisplay}
                </a>
                <p className="text-sm text-ink-soft">{t('contact.phoneNote')}</p>
              </Row>
              <Row icon="message" label={t('contact.whatsapp')}>
                <a href={whatsapp} className={link}>
                  {phoneDisplay}
                </a>
              </Row>
              <Row icon="mail" label={t('contact.email')}>
                <a href={mailtoHref} className={link}>
                  {definicoes.email || site.email}
                </a>
              </Row>
              {definicoes.horario ? (
                <Row icon="clock" label={t('contact.hours')}>
                  <p className="font-display text-lg font-bold">{definicoes.horario}</p>
                </Row>
              ) : null}
              <Row icon="mapPin" label={t('contact.area')}>
                <a href={site.mapsUrl} className={link}>
                  {definicoes.morada || 'Viana do Castelo, Portugal'}
                </a>
                <p className="text-sm text-ink-soft">{t('contact.openMap')}</p>
              </Row>
            </dl>

            {/* On a computer: scan with the phone to open WhatsApp. Not shown on phones. */}
            <div className="mt-10 hidden rounded-(--radius-l) bg-mist p-6 md:flex md:items-center md:gap-6 lg:block">
              {/* Generated here from the WhatsApp link (no user input), so inlining is safe. */}
              <div
                role="img"
                aria-label={t('contact.qrAlt')}
                className="size-40 shrink-0 rounded-s bg-white p-3 [&>svg]:size-full"
                dangerouslySetInnerHTML={{ __html: qr }}
              />
              <div className="lg:mt-5">
                <h2 className="text-xl font-bold">{t('contact.qrHeading')}</h2>
                <p className="mt-2 text-ink-soft">{t('contact.qrText')}</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold tracking-[-0.02em]">{t('contact.formHeading')}</h2>
            <div className="mt-6">
              <ContactForm
                locale={locale}
                servicos={servicos.map((s) => ({ id: s.id, titulo: s.titulo }))}
                phoneDisplay={phoneDisplay}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
