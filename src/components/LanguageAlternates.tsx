'use client'

import { useEffect, useSyncExternalStore } from 'react'

import type { Locale } from '@/i18n/routing'

/**
 * Pages whose URL parameter is translated (a service slug) tell the language switcher where
 * the same page lives in each language. The header sits in the layout, outside the page, so a
 * tiny shared store is used instead of React context.
 *
 * Without JavaScript the switcher keeps the current slug; the service page then finds the
 * service in any language and redirects to the right address.
 */
export type SlugsByLocale = Record<Locale, string>

let current: SlugsByLocale | null = null
const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const set = (value: SlugsByLocale | null) => {
  current = value
  listeners.forEach((l) => l())
}

export function useAlternateSlugs(): SlugsByLocale | null {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  )
}

export function SetAlternateSlugs({ slugs }: { slugs: SlugsByLocale }) {
  useEffect(() => {
    set(slugs)
    return () => set(null)
  }, [slugs])
  return null
}
