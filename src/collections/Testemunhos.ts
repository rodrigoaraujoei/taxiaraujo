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
      'Só opiniões reais de clientes. Nunca invente nem altere o sentido do texto. Só aparecem no site os que têm a caixa de autorização marcada.',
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
      admin: { description: 'O nome como aparece na opinião original.' },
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
        { label: 'Deutsch', value: 'de' },
        { label: 'Español', value: 'es' },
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
      admin: { position: 'sidebar', description: 'Ex.: Facebook, Google, email, WhatsApp.' },
    },
    {
      name: 'autorizado',
      type: 'checkbox',
      label: 'Tenho autorização do cliente para publicar',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'Sem esta caixa marcada, o testemunho fica guardado aqui mas NÃO aparece no site. Marque só depois de o cliente dizer que sim (guarde essa mensagem).',
      },
    },
    {
      name: 'nomePublico',
      type: 'text',
      label: 'Nome a mostrar no site (opcional)',
      admin: {
        position: 'sidebar',
        description:
          'Se o cliente preferir, ex.: "Sarah T." ou "Sarah, Reino Unido". Vazio = usa o nome acima.',
      },
    },
  ],
}
