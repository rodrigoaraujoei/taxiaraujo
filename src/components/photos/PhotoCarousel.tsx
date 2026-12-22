'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

import { Icon } from '@/components/Icon'
import type { PhotoItem } from '@/lib/photos'

import { Lightbox } from './Lightbox'

const arrow =
  'grid size-12 place-items-center rounded-full border-2 border-ink text-ink transition-transform duration-200 ease-spring hover:bg-ink hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-30'

/**
 * A row of photos that scrolls sideways (swipe, trackpad or the two buttons). It never moves
 * by itself. Each photo opens the lightbox.
 */
export function PhotoCarousel({ photos }: { photos: PhotoItem[] }) {
  const t = useTranslations()
  const track = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [open, setOpen] = useState<number | null>(null)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    })
  }, [])

  useEffect(() => {
    update()
    const el = track.current
    if (!el) return
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' })
  }

  const scrollable = !(edges.start && edges.end)

  return (
    <div>
      {scrollable ? (
        <div className="mb-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={edges.start}
            aria-label={t('home.carouselPrev')}
            className={arrow}
          >
            <Icon name="chevronRight" className="size-6 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={edges.end}
            aria-label={t('home.carouselNext')}
            className={arrow}
          >
            <Icon name="chevronRight" className="size-6" />
          </button>
        </div>
      ) : null}

      <ul
        ref={track}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6"
      >
        {photos.map((p, i) => (
          <li key={p.id} className="w-[80%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-(--radius-l) bg-mist"
            >
              <span className="sr-only">{t('photos.open')}: </span>
              <Image
                src={p.thumb.src}
                alt={p.alt}
                width={p.thumb.width}
                height={p.thumb.height}
                sizes="(min-width: 1024px) 31vw, (min-width: 640px) 45vw, 80vw"
                loading="lazy"
                style={{ objectPosition: p.focus }}
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-spring group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </div>
  )
}
