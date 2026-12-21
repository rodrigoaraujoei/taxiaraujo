import Image from 'next/image'

import type { Foto } from '@/payload-types'

/**
 * Payload returns absolute URLs when serverURL is set; next/image serves them as local files
 * (localPatterns in next.config), so only the path is kept.
 */
const localPath = (url: string | null | undefined) =>
  url ? url.replace(/^https?:\/\/[^/]+/, '') : url

/** A photo from the CMS (WebP sizes made on upload; next/image adds AVIF). */
export function CmsPhoto({
  foto,
  sizes,
  className,
  priority = false,
}: {
  foto: Foto
  sizes: string
  className?: string
  priority?: boolean
}) {
  const src = localPath(foto.sizes?.grande?.url ?? foto.url)
  const width = foto.sizes?.grande?.width ?? foto.width
  const height = foto.sizes?.grande?.height ?? foto.height
  if (!src || !width || !height) return null
  return (
    <Image
      src={src}
      alt={foto.alt ?? ''}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      className={className}
    />
  )
}

/** Empty slot shown until a real photo is uploaded (never a generated image). */
export function PhotoSlot({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid place-items-center rounded-m border-2 border-dashed border-line bg-mist text-sm font-semibold text-ink-soft ${className}`}
    >
      {label}
    </div>
  )
}
