import type { Access, CollectionConfig } from 'payload'
import { totpAccess } from 'payload-totp'

import { isLoggedIn } from '../access/roles'
import { revalidateSite } from '../lib/revalidate'

/**
 * The public site only ever sees testimonials with the "authorised to publish" box ticked.
 * Logged-in users (after their 2FA code) see all of them in the admin.
 */
const readTestemunhos: Access = async (args) => {
  if (args.req.user && (await totpAccess(isLoggedIn)(args)) === true) return true
  return { autorizado: { equals: true } }
}

export const Testemunhos: CollectionConfig = {
  slug: 'testemunhos',
  labels: { singular: 'Testemunho', plural: 'Testemunhos' },
  defaultSort: '-data',
  admin: {
    useAsTitle: 'nome',
    defaultColumns: ['nome', 'lingua', 'data', 'autorizado'],
    group: 'Conteúdo do site',
    description:
      'Só opiniões reais de clientes, com autorização para publicar. Nunca invente nem altere o sentido do texto.',
  },
  access: { read: readTestemunhos },
  // readTestemunhos already checks the 2FA code itself.
  custom: { totp: { disableAccessWrapper: { read: true } } },
  hooks: {
    afterChange: [() => revalidateSite()],
    afterDelete: [() => revalidateSite()],
  },
  fields: [
    {
      name: 'nome',
      type: 'text',
      label: 'Nome do cliente',
      required: true,
      admin: { description: 'Como o cliente aceitou ser identificado, ex.: "Marie, Lyon".' },
    },
    {
      name: 'texto',
      type: 'textarea',
      label: 'Testemunho',
      required: true,
      admin: { description: 'Copie o texto tal como o cliente o escreveu, na língua original.' },
    },
    {
      name: 'lingua',
      type: 'select',
      label: 'Língua do testemunho',
      required: true,
      defaultValue: 'pt',
      options: [
        { label: 'Português', value: 'pt' },
        { label: 'English', value: 'en' },
        { label: 'Français', value: 'fr' },
        { label: 'Italiano', value: 'it' },
        { label: 'Outra', value: 'outra' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'data',
      type: 'date',
      label: 'Data',
      required: true,
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' },
      },
    },
    {
      name: 'origem',
      type: 'text',
      label: 'Onde foi escrito (opcional)',
      admin: { position: 'sidebar', description: 'Ex.: Google, email, WhatsApp.' },
    },
    {
      name: 'autorizado',
      type: 'checkbox',
      label: 'Tenho autorização do cliente para publicar',
      required: true,
      validate: (value: boolean | null | undefined) =>
        value === true || 'Só pode guardar testemunhos com autorização do cliente.',
    },
  ],
}
