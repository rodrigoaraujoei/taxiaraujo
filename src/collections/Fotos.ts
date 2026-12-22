import path from 'path'
import type { CollectionConfig } from 'payload'

import { publicRead } from '../access/roles'
import { revalidateSite } from '../lib/revalidate'

export const Fotos: CollectionConfig = {
  slug: 'fotos',
  labels: { singular: 'Foto', plural: 'Fotos' },
  defaultSort: '-data',
  admin: {
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'servico', 'destaque', 'data'],
    group: 'Conteúdo do site',
    description:
      'Fotos reais da frota e dos serviços. Nunca use fotos geradas ou alteradas com inteligência artificial, nem fotos que mostrem a casa ou o número da porta.',
  },
  access: { read: publicRead },
  custom: { totp: { disableAccessWrapper: { read: true } } },
  hooks: {
    afterChange: [() => revalidateSite()],
    afterDelete: [() => revalidateSite()],
  },
  upload: {
    // Files go to ./fotos on the PC. On Railway, UPLOADS_DIR points at a persistent volume
    // (e.g. /data): without it, every deploy would wipe the uploaded photos.
    staticDir: process.env.UPLOADS_DIR ? path.join(process.env.UPLOADS_DIR, 'fotos') : 'fotos',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    // Large originals from phones are shrunk; EXIF (incl. GPS location) is removed by sharp.
    resizeOptions: { width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true },
    formatOptions: { format: 'webp', options: { quality: 82 } },
    // Smaller copies for the site; next/image also serves AVIF to browsers that support it.
    imageSizes: [
      {
        name: 'miniatura',
        width: 480,
        height: 360,
        position: 'centre',
        formatOptions: { format: 'webp', options: { quality: 78 } },
      },
      {
        name: 'cartao',
        width: 960,
        withoutEnlargement: true,
        formatOptions: { format: 'webp', options: { quality: 80 } },
      },
      {
        name: 'grande',
        width: 1600,
        withoutEnlargement: true,
        formatOptions: { format: 'webp', options: { quality: 82 } },
      },
      {
        name: 'grandeAvif',
        width: 1600,
        withoutEnlargement: true,
        formatOptions: { format: 'avif', options: { quality: 55 } },
      },
    ],
    adminThumbnail: 'miniatura',
    focalPoint: true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Descrição da foto (texto alternativo)',
      localized: true,
      validate: (
        value: string | null | undefined,
        { req }: { req: { locale?: string | null } },
      ) => {
        if ((!req.locale || req.locale === 'pt') && !value?.trim()) {
          return 'Escreva uma descrição em Português (é lida por pessoas cegas e pelo Google).'
        }
        return true
      },
      admin: {
        description:
          'Descreva o que se vê, numa frase. Ex.: "Kia EV3 branco da Táxi Araújo junto ao rio Lima". Obrigatório em Português; recomendado nas outras línguas.',
      },
    },
    {
      name: 'legenda',
      type: 'text',
      label: 'Legenda (opcional)',
      localized: true,
      admin: { description: 'Texto curto que aparece por baixo da foto na galeria.' },
    },
    {
      name: 'servico',
      type: 'relationship',
      relationTo: 'servicos',
      label: 'Serviço',
      admin: {
        position: 'sidebar',
        description: 'A foto aparece na galeria deste serviço e no filtro da página Fotos.',
      },
    },
    {
      name: 'destaque',
      type: 'checkbox',
      label: 'Mostrar na página inicial',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'data',
      type: 'date',
      label: 'Data da foto',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' },
      },
    },
    {
      name: 'credito',
      type: 'text',
      label: 'Crédito (quem tirou a foto)',
      admin: { position: 'sidebar' },
    },
    {
      name: 'fotoReal',
      type: 'checkbox',
      label: 'Confirmo que é uma foto real, sem alterações feitas com inteligência artificial',
      required: true,
      validate: (value: boolean | null | undefined) =>
        value === true || 'Só pode publicar fotos reais. Marque a confirmação.',
    },
  ],
}
