'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useId, useState } from 'react'

import type { PhotoItem } from '@/lib/photos'

import { Lightbox } from './Lightbox'

/** A filter button: a service (by id) or "fleet" for photos not linked to a service. */
export type PhotoFilter = { value: number | 'frota'; label: string }

const chip =
  'inline-flex min-h-11 items-center rounded-full border-2 px-4 font-display text-sm font-semibold transition-transform duration-200 ease-spring active:scale-[0.97]'

/**
 * Grid of photos; each opens the lightbox. With filters, buttons show one service at a time
 * (aria-pressed) and the number of photos shown is announced. Without JavaScript every photo
 * is shown.
 */
export function PhotoGallery({
  photos,
  filters = [],
  eager = 0,
}: {
  photos: PhotoItem[]
  filters?: PhotoFilter[]
  /** How many photos are on screen at first (load them straight away, not lazily). */
  eager?: number
}) {
  const t = useTranslations('photos')
  const labelId = useId()
  const [filter, setFilter] = useState<PhotoFilter['value'] | 'all'>('all')
  const [open, setOpen] = useState<number | null>(null)

  const shown = photos.filter((p) =>
    filter === 'all' ? true : filter === 'frota' ? p.servico === null : p.servico === filter,
  )

  if (photos.length === 0) return <p className="text-lg text-ink-soft">{t('empty')}</p>

  const options: { value: PhotoFilter['value'] | 'all'; label: string }[] = [
    { value: 'all', label: t('all') },
    ...filters,
  ]

  return (
    <div>
      {filters.length ? (
        <div className="mb-8">
          <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2">
            <span id={labelId} className="sr-only">
              {t('filterLabel')}
            </span>
            {options.map((o) => {
              const active = filter === o.value
              return (
                <button
                  key={String(o.value)}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(o.value)}
                  className={`${chip} ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-white text-ink hover:border-ink'
                  }`}
                >
                  {o.label}
                </button>
              )
            })}
          </div>
          <p aria-live="polite" className="mt-4 text-sm text-ink-soft">
            {t('count', { count: shown.length })}
          </p>
        </div>
      ) : null}

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-m bg-mist"
            >
              <span className="sr-only">{t('open')}: </span>
              <Image
                src={p.thumb.src}
                alt={p.alt}
                width={p.thumb.width}
                height={p.thumb.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                loading={i < eager ? 'eager' : 'lazy'}
                fetchPriority={i === 0 && eager ? 'high' : undefined}
                style={{ objectPosition: p.focus }}
                className="aspect-square w-full object-cover transition-transform duration-300 ease-spring group-hover:scale-[1.04]"
              />
            </button>
            {p.legenda ? <p className="mt-2 text-sm text-ink-soft">{p.legenda}</p> : null}
          </li>
        ))}
      </ul>

      <Lightbox photos={shown} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </div>
  )
}
