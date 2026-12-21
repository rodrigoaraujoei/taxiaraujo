'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { Link, usePathname } from '@/i18n/navigation'
import type { StaticPathname } from '@/i18n/routing'

import { CallButton } from './CallButton'
import { Icon } from './Icon'
import { LanguageList, LanguageMenu } from './LanguageSwitcher'

const items: { href: StaticPathname; key: 'home' | 'services' | 'photos' | 'contact' }[] = [
  { href: '/', key: 'home' },
  { href: '/servicos', key: 'services' },
  { href: '/fotos', key: 'photos' },
  { href: '/contactos', key: 'contact' },
]

function isCurrent(pathname: string, href: StaticPathname) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const t = useTranslations()
  const pathname = usePathname()
  // The menu remembers the page it was opened on, so it closes by itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Escape closes the menu and returns focus to the button (a11y skill).
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenOn(null)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6 lg:h-[72px] lg:gap-2">
        <Link href="/" className="shrink-0 rounded-s">
          {/* Below 640px there is no room for 120px+ of logo next to the call button: symbol only. */}
          <Image
            src="/brand/logos/svg/simbolo-fundo-escuro.svg"
            alt={t('logo.homeAlt')}
            width={40}
            height={40}
            priority
            unoptimized
            className="size-10 sm:hidden"
          />
          <Image
            src="/brand/logos/svg/logo-horizontal-fundo-escuro.svg"
            alt={t('logo.homeAlt')}
            width={160}
            height={44}
            priority
            unoptimized
            className="hidden h-11 w-auto sm:block"
          />
        </Link>

        <nav aria-label={t('nav.label')} className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => {
              const current = isCurrent(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    className="relative inline-flex min-h-11 items-center rounded-s px-3 font-display font-semibold text-white hover:text-brand aria-[current=page]:text-brand after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-200 after:ease-spring hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <LanguageMenu />
        </div>

        <CallButton className="ml-auto lg:ml-2" />

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-s text-white hover:text-brand lg:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} className="size-6" />
          <span className="sr-only">{open ? t('nav.menuClose') : t('nav.menuOpen')}</span>
        </button>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-white/15 bg-ink lg:hidden">
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-4 sm:px-6">
          <nav aria-label={t('nav.label')}>
            <ul>
              {items.map((item) => (
                <li key={item.href} className="border-b border-white/10 last:border-b-0">
                  <Link
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                    className="flex min-h-12 items-center justify-between font-display text-lg font-semibold text-white aria-[current=page]:text-brand"
                  >
                    {t(`nav.${item.key}`)}
                    {isCurrent(pathname, item.href) && (
                      <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageList />
        </div>
      </div>
    </header>
  )
}
