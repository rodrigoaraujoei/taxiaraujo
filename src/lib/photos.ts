import type { Foto } from '@/payload-types'

/** CSS object-position from the focal point chosen in the admin (centre by default). */
export const focusOf = (foto: Pick<Foto, 'focalX' | 'focalY'>) =>
  `${foto.focalX ?? 50}% ${foto.focalY ?? 50}%`

/**
 * Payload returns absolute URLs when serverURL is set; next/image serves them as local files
 * (localPatterns in next.config), so only the path is kept.
 */
export const localPath = (url: string | null | undefined) =>
  url ? url.replace(/^https?:\/\/[^/]+/, '') : null

type Size = { src: string; width: number; height: number }

/** What the gallery, the carousel and the lightbox need from a photo (plain, serialisable). */
export type PhotoItem = {
  id: number
  alt: string
  legenda: string | null
  credito: string | null
  servico: number | null
  /** Where to keep the crop centred (object-position). */
  focus: string
  thumb: Size
  large: Size
}

function size(
  s: { url?: string | null; width?: number | null; height?: number | null } | undefined,
  foto: Foto,
): Size | null {
  const src = localPath(s?.url ?? foto.url)
  const width = s?.width ?? foto.width
  const height = s?.height ?? foto.height
  return src && width && height ? { src, width, height } : null
}

export function toPhotoItem(foto: Foto): PhotoItem | null {
  const thumb = size(foto.sizes?.cartao, foto)
  const large = size(foto.sizes?.grande, foto)
  if (!thumb || !large) return null
  return {
    id: foto.id,
    alt: foto.alt ?? '',
    legenda: foto.legenda ?? null,
    credito: foto.credito ?? null,
    servico: typeof foto.servico === 'object' ? (foto.servico?.id ?? null) : (foto.servico ?? null),
    focus: focusOf(foto),
    thumb,
    large,
  }
}

export const toPhotoItems = (fotos: Foto[]) =>
  fotos.map(toPhotoItem).filter((p): p is PhotoItem => p !== null)
