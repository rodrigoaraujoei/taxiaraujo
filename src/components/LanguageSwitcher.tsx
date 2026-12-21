'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'

import { Link, usePathname } from '@/i18n/navigation'
import { htmlLang, languageNames, locales, type Locale } from '@/i18n/routing'

import { Icon } from './Icon'
import { useAlternateSlugs } from './LanguageAlternates'

/** Links to the same page in each language. Names are written in their own language. */
function useLanguageLinks() {
  const pathname = usePathname()
  const params = useParams()
  const current = useLocale() as Locale
  const slugs = useAlternateSlugs()
  // next-intl needs the dynamic params (e.g. a service slug) to rebuild the path. A service's
  // slug is translated too, so the page tells us the slug for each language.
  const { locale: _locale, ...rest } = params as Record<string, string>
  type Href = Parameters<typeof Link>[0]['href']
  const hrefFor = (l: Locale): Href => {
    if (!Object.keys(rest).length) return pathname as Href
    const localized = slugs?.[l] ? { ...rest, slug: slugs[l] } : rest
    return { pathname, params: localized } as Href
  }

  return locales.map((l) => ({
    locale: l,
    href: hrefFor(l),
    name: languageNames[l],
    current: l === current,
  }))
}

/** Desktop: a disclosure button that opens the list of languages. */
export function LanguageMenu() {
  const t = useTranslations('nav')
  const current = useLocale() as Locale
  const links = useLanguageLinks()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    // Move focus to the current language, so arrowing/tabbing starts in the right place.
    rootRef.current?.querySelector<HTMLAnchorElement>('[aria-current]')?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-11 items-center gap-2 rounded-s px-3 font-display font-semibold text-white hover:text-brand"
      >
        <Icon name="globe" className="size-[18px]" />
        <span className="sr-only">{t('languagePrefix')}</span>
        <span lang={htmlLang[current]}>{languageNames[current]}</span>
        <Icon
          name="chevronDown"
          className={`size-4 transition-transform duration-200 ease-spring ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <ul
        id={listId}
        hidden={!open}
        className="on-light absolute right-0 z-50 mt-2 min-w-48 rounded-m bg-white p-2 text-ink shadow-floating"
      >
        {links.map((l) => (
          <li key={l.locale}>
            <Link
              href={l.href}
              locale={l.locale}
              lang={htmlLang[l.locale]}
              hrefLang={htmlLang[l.locale]}
              aria-current={l.current ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center justify-between gap-4 rounded-s px-3 hover:bg-mist aria-[current=page]:font-semibold"
            >
              {l.name}
              {l.current && <Icon name="check" className="size-4 text-brand-deep" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Mobile (inside the menu panel): the four languages as plain links. */
export function LanguageList() {
  const t = useTranslations('nav')
  const links = useLanguageLinks()
  const headingId = useId()

  return (
    <nav aria-labelledby={headingId}>
      <p id={headingId} className="mb-2 text-sm text-on-dark-soft">
        {t('language')}
      </p>
      <ul className="grid grid-cols-2 gap-2">
        {links.map((l) => (
          <li key={l.locale}>
            <Link
              href={l.href}
              locale={l.locale}
              lang={htmlLang[l.locale]}
              hrefLang={htmlLang[l.locale]}
              aria-current={l.current ? 'page' : undefined}
              className="flex min-h-12 items-center justify-between rounded-s border border-white/25 px-4 font-display font-semibold text-white aria-[current=page]:border-brand aria-[current=page]:bg-white/10"
            >
              {l.name}
              {l.current && <Icon name="check" className="size-4 text-brand" />}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
