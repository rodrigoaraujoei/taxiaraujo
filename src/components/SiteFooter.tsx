import { useTranslations } from 'next-intl'
import Image from 'next/image'

import { Link } from '@/i18n/navigation'
import { mailtoHref, site, telHref, whatsappHref } from '@/lib/site'

import { Icon, type IconName } from './Icon'
import { Signature } from './Signature'

function FooterLink({
  href,
  icon,
  children,
}: {
  href: string
  icon: IconName
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center gap-3 rounded-s text-white underline-offset-4 hover:text-brand hover:underline"
    >
      <Icon name={icon} className="size-5 shrink-0 text-brand" />
      <span>{children}</span>
    </a>
  )
}

export function SiteFooter() {
  const t = useTranslations()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:py-16">
        <div className="space-y-4">
          <Image
            src="/brand/logos/svg/logo-horizontal-fundo-escuro.svg"
            alt={t('logo.alt')}
            width={160}
            height={44}
            unoptimized
            className="h-11 w-auto"
          />
          <p className="max-w-xs text-on-dark-soft">
            <Signature text={t('footer.signature')} />
          </p>
        </div>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="mb-3 text-base font-semibold text-white">
            {t('footer.contact')}
          </h2>
          <ul className="space-y-1">
            <li>
              <FooterLink href={telHref} icon="phone">
                {t('phone.display')}
              </FooterLink>
              <p className="pl-8 text-sm text-on-dark-soft">{t('phone.note')}</p>
            </li>
            <li>
              <FooterLink href={whatsappHref} icon="message">
                {t('cta.whatsapp')}
              </FooterLink>
            </li>
            <li>
              <FooterLink href={mailtoHref} icon="mail">
                {site.email}
              </FooterLink>
            </li>
            <li>
              <FooterLink href={site.mapsUrl} icon="mapPin">
                {t('footer.addressValue')}
              </FooterLink>
            </li>
          </ul>
        </section>

        <section aria-labelledby="footer-social">
          <h2 id="footer-social" className="mb-3 text-base font-semibold text-white">
            {t('footer.social')}
          </h2>
          <ul className="space-y-1">
            <li>
              <FooterLink href={site.facebook} icon="facebook">
                Facebook
              </FooterLink>
            </li>
            <li>
              <FooterLink href={site.instagram} icon="instagram">
                Instagram
              </FooterLink>
            </li>
          </ul>
        </section>

        <nav aria-label={t('nav.footerLabel')}>
          <h2 className="mb-3 text-base font-semibold text-white">{t('footer.legal')}</h2>
          <ul className="space-y-1">
            <li>
              <Link
                href="/acessibilidade"
                className="inline-flex min-h-11 items-center rounded-s text-white underline-offset-4 hover:text-brand hover:underline"
              >
                {t('pages.accessibility')}
              </Link>
            </li>
            <li>
              <Link
                href="/privacidade"
                className="inline-flex min-h-11 items-center rounded-s text-white underline-offset-4 hover:text-brand hover:underline"
              >
                {t('pages.privacy')}
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 pt-6 pb-24 text-sm text-on-dark-soft sm:px-6 md:flex-row md:justify-between md:pb-24 lg:pb-6">
          <p>
            © {year} {site.legalName} · NIF {site.nif}
          </p>
          <p>{t('footer.license')}</p>
        </div>
      </div>
    </footer>
  )
}
