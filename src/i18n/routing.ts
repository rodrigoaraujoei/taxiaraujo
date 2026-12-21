import { defineRouting } from 'next-intl/routing'

export const locales = ['pt', 'en', 'fr', 'it', 'de', 'es'] as const
export type Locale = (typeof locales)[number]

/** Value for <html lang> and hreflang. PT is European Portuguese. */
export const htmlLang: Record<Locale, string> = {
  pt: 'pt-PT',
  en: 'en',
  fr: 'fr',
  it: 'it',
  de: 'de',
  es: 'es',
}

/** Language names, always written in their own language (a11y skill: no flags). */
export const languageNames: Record<Locale, string> = {
  pt: 'Português',
  en: 'English',
  fr: 'Français',
  it: 'Italiano',
  de: 'Deutsch',
  es: 'Español',
}

/**
 * Internal paths (keys) are the Portuguese folder names in src/app/(frontend)/[locale].
 * Each language gets its own translated URL; PT has no prefix (`/`), the others do (`/en`, …).
 */
export const routing = defineRouting({
  locales,
  defaultLocale: 'pt',
  localePrefix: 'as-needed',
  // Keep URLs stable: the visitor chooses the language, we do not redirect by browser language.
  localeDetection: false,
  pathnames: {
    '/': '/',
    '/servicos': {
      pt: '/servicos',
      en: '/services',
      fr: '/services',
      it: '/servizi',
      de: '/leistungen',
      es: '/servicios',
    },
    // The slug itself is translated in the CMS (Serviços → "Endereço da página").
    '/servicos/[slug]': {
      pt: '/servicos/[slug]',
      en: '/services/[slug]',
      fr: '/services/[slug]',
      it: '/servizi/[slug]',
      de: '/leistungen/[slug]',
      es: '/servicios/[slug]',
    },
    '/fotos': {
      pt: '/fotos',
      en: '/photos',
      fr: '/photos',
      it: '/foto',
      de: '/fotos',
      es: '/fotos',
    },
    '/contactos': {
      pt: '/contactos',
      en: '/contact',
      fr: '/contact',
      it: '/contatti',
      de: '/kontakt',
      es: '/contacto',
    },
    '/acessibilidade': {
      pt: '/acessibilidade',
      en: '/accessibility',
      fr: '/accessibilite',
      it: '/accessibilita',
      de: '/barrierefreiheit',
      es: '/accesibilidad',
    },
    '/privacidade': {
      pt: '/privacidade',
      en: '/privacy',
      fr: '/confidentialite',
      it: '/privacy',
      de: '/datenschutz',
      es: '/privacidad',
    },
  },
})

export type AppPathname = keyof typeof routing.pathnames

/** Pages without parameters (header links, simple pages). */
export type StaticPathname = Exclude<AppPathname, `${string}[${string}]${string}`>
