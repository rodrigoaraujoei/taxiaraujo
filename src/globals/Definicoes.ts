import type { GlobalConfig } from 'payload'

import { publicRead } from '../access/roles'
import { revalidateSite } from '../lib/revalidate'

export const Definicoes: GlobalConfig = {
  slug: 'definicoes',
  label: 'Contactos e definições',
  admin: {
    group: 'Configuração',
    description: 'Telefone, WhatsApp, email, horário e redes sociais usados em todo o site.',
  },
  access: { read: publicRead },
  custom: { totp: { disableAccessWrapper: { read: true } } },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'telefone',
          type: 'text',
          label: 'Telefone (como aparece)',
          required: true,
          defaultValue: '926 045 402',
        },
        {
          name: 'telefoneInternacional',
          type: 'text',
          label: 'Telefone internacional',
          required: true,
          defaultValue: '+351926045402',
          validate: (value: string | null | undefined) =>
            /^\+\d{9,15}$/.test(value ?? '') ||
            'Use o formato +351 seguido do número, sem espaços.',
          admin: { description: 'Formato +351926045402 (sem espaços). Usado nos botões "Ligar".' },
        },
      ],
    },
    {
      name: 'whatsapp',
      type: 'text',
      label: 'Número de WhatsApp',
      required: true,
      defaultValue: '351926045402',
      validate: (value: string | null | undefined) =>
        /^\d{9,15}$/.test(value ?? '') || 'Só números, com o código do país, sem + nem espaços.',
      admin: { description: 'Só números, com o 351 à frente, ex.: 351926045402.' },
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email',
      required: true,
      defaultValue: 'booking@taxiaraujo.com',
    },
    {
      name: 'horario',
      type: 'text',
      label: 'Horário',
      localized: true,
      admin: { description: 'Ex.: "Todos os dias, 24 horas". Deixe vazio se não quiser mostrar.' },
    },
    {
      name: 'morada',
      type: 'text',
      label: 'Localização',
      localized: true,
      required: true,
      defaultValue: 'Viana do Castelo, Portugal',
      admin: {
        description:
          'Só a cidade. Nunca escreva a rua nem o número da porta (é uma casa particular).',
      },
    },
    {
      name: 'linguasFaladas',
      type: 'select',
      label: 'Línguas em que atendemos',
      hasMany: true,
      defaultValue: ['pt', 'en', 'fr', 'it'],
      options: [
        { label: 'Português', value: 'pt' },
        { label: 'English', value: 'en' },
        { label: 'Français', value: 'fr' },
        { label: 'Italiano', value: 'it' },
        { label: 'Español', value: 'es' },
      ],
    },
    {
      name: 'sobreNos',
      type: 'group',
      label: 'Sobre nós (página inicial)',
      admin: {
        description:
          'Texto curto sobre a empresa. Separe os parágrafos com uma linha em branco. Para pôr palavras a negrito, escreva-as entre dois asteriscos: **compromisso 100% elétrico**. Sem "verde", "eco" nem "sustentável".',
      },
      fields: [
        { name: 'titulo', type: 'text', label: 'Título', localized: true },
        { name: 'texto', type: 'textarea', label: 'Texto', localized: true },
        {
          name: 'foto',
          type: 'upload',
          relationTo: 'fotos',
          label: 'Foto',
          admin: {
            description: 'Aparece por baixo do título. Vazio = espaço "Foto a substituir".',
          },
        },
      ],
    },
    {
      name: 'facebookAvaliacao',
      type: 'group',
      label: 'Recomendações no Facebook',
      admin: {
        description:
          'Copie da página do Facebook ("X% recomendam (N críticas)"). Atualize de vez em quando e mude a data. Vazio = não aparece no site.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'percentagem',
              type: 'number',
              label: '% que recomendam',
              min: 0,
              max: 100,
            },
            { name: 'total', type: 'number', label: 'Número de críticas', min: 0 },
            {
              name: 'verificadoEm',
              type: 'date',
              label: 'Verificado em',
              admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' } },
            },
          ],
        },
      ],
    },
    {
      name: 'redes',
      type: 'group',
      label: 'Redes sociais',
      fields: [
        { name: 'facebook', type: 'text', label: 'Facebook (endereço completo)' },
        { name: 'instagram', type: 'text', label: 'Instagram (endereço completo)' },
      ],
    },
  ],
}
