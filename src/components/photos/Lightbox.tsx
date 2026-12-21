'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

import { Icon } from '@/components/Icon'
import type { PhotoItem } from '@/lib/photos'

const ctrl =
  'grid size-12 place-items-center rounded-full bg-ink/70 text-white sm:bg-white/10 transition-transform duration-200 ease-spring hover:bg-white hover:text-ink active:scale-95 focus-visible:outline-white'

/**
 * One photo at a time, large, in a native modal <dialog>: the browser keeps focus inside and
 * Escape closes it. Arrow keys and a swipe move between photos; focus goes back to the photo
 * that opened it.
 */
export function Lightbox({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: PhotoItem[]
  index: number | null
  onIndex: (i: number) => void
  onClose: () => void
}) {
  const t = useTranslations('photos')
  const ref = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const swipeX = useRef<number | null>(null)

  const open = index !== null
  const total = photos.length
  const photo = open ? photos[index] : null

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      opener.current = document.activeElement as HTMLElement | null
      document.documentElement.style.overflow = 'hidden'
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const go = (delta: number) => {
    if (index === null || total < 2) return
    onIndex((index + delta + total) % total)
  }

  return (
    <dialog
      ref={ref}
      aria-label={t('dialog')}
      onClose={() => {
        document.documentElement.style.overflow = ''
        onClose()
        opener.current?.focus()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      onPointerDown={(e) => {
        swipeX.current = e.clientX
      }}
      onPointerUp={(e) => {
        if (swipeX.current === null) return
        const dx = e.clientX - swipeX.current
        swipeX.current = null
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
      }}
      className="lightbox m-0 h-dvh max-h-none w-full max-w-none bg-ink p-0 text-white backdrop:bg-ink/80"
    >
      {photo ? (
        <div className="grid h-full grid-rows-[auto_1fr_auto] gap-4 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="font-display font-semibold" aria-live="polite">
              {t('position', { current: index! + 1, total })}
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => ref.current?.close()}
              aria-label={t('close')}
              className={ctrl}
            >
              <Icon name="close" className="size-6" />
            </button>
          </div>

          <div className="relative flex min-h-0 items-center justify-center gap-2 sm:gap-4">
            {total > 1 ? (
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t('prev')}
                className={`${ctrl} absolute left-0 z-10 sm:static`}
              >
                <Icon name="chevronRight" className="size-7 rotate-180" />
              </button>
            ) : null}
            <Image
              key={photo.id}
              src={photo.large.src}
              alt={photo.alt}
              width={photo.large.width}
              height={photo.large.height}
              sizes="100vw"
              loading="eager"
              draggable={false}
              className="lightbox-photo max-h-full w-auto max-w-full min-w-0 rounded-m object-contain select-none"
            />
            {total > 1 ? (
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t('next')}
                className={`${ctrl} absolute right-0 z-10 sm:static`}
              >
                <Icon name="chevronRight" className="size-7" />
              </button>
            ) : null}
          </div>

          <div className="mx-auto max-w-3xl text-center text-sm text-on-dark-soft">
            {photo.legenda ? <p className="text-base text-white">{photo.legenda}</p> : null}
            {photo.credito ? <p>{t('credit', { name: photo.credito })}</p> : null}
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
