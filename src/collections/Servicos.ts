import type { CollectionConfig } from 'payload'

import { publicRead } from '../access/roles'
import { slugify } from '../lib/slugify'
import { revalidateSite } from '../lib/revalidate'

/** Icons the Editora can choose from; the site draws them (Lucide). */
export const serviceIcons = [
  { label: 'Mochila (Caminho de Santiago)', value: 'mochila' },
  { label: 'Caixa / encomenda (entregas)', value: 'encomenda' },
  { label: 'Avião (aeroporto)', value: 'aviao' },
  { label: 'Coração (casamentos)', value: 'coracao' },
  { label: 'Mapa (viagens turísticas)', value: 'mapa' },
  { label: 'Escola (transporte escolar)', value: 'escola' },
  { label: 'Pasta (empresas)', value: 'pasta' },
  { label: 'Tomada elétrica', value: 'tomada' },
  { label: 'Carro', value: 'carro' },
] as const

export const Servicos: CollectionConfig = {
  slug: 'servicos',
  labels: { singular: 'Serviço', plural: 'Serviços' },
  defaultSort: 'ordem',
  admin: {
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'ordem', 'destaque', 'revisto', 'updatedAt'],
    group: 'Conteúdo do site',
    description:
      'Os serviços que aparecem no site. Escreva primeiro em Português; depois mude a língua no topo da página para traduzir.',
  },
  access: { read: publicRead },
  // The public site reads services without login, so the 2FA wrapper must not block reading.
  custom: { totp: { disableAccessWrapper: { read: true } } },
  hooks: {
    afterChange: [() => revalidateSite()],
    afterDelete: [() => revalidateSite()],
  },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      label: 'Título',
      localized: true,
      required: true,
      admin: { description: 'Ex.: "Caminho de Santiago: transporte de mochilas e malas".' },
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Endereço da página (slug)',
      localized: true,
      index: true,
      admin: {
        position: 'sidebar',
        description:
          'Parte final do endereço, ex.: caminho-de-santiago. Se ficar vazio, é criado a partir do título. Evite mudar depois de publicado.',
      },
      hooks: {
        beforeValidate: [
          ({ value, siblingData }) => {
            const source = typeof value === 'string' && value.trim() ? value : siblingData?.titulo
            return typeof source === 'string' ? slugify(source) : value
          },
        ],
      },
    },
    {
      name: 'resumo',
      type: 'textarea',
      label: 'Resumo',
      localized: true,
      required: true,
      maxLength: 220,
      admin: {
        description: 'Uma ou duas frases para o cartão do serviço na página inicial (máx. 220).',
      },
    },
    {
      name: 'texto',
      type: 'richText',
      label: 'Texto completo',
      localized: true,
      admin: { description: 'Aparece na página do serviço.' },
    },
    {
      name: 'icone',
      type: 'select',
      label: 'Ícone',
      required: true,
      defaultValue: 'carro',
      options: [...serviceIcons],
      admin: { position: 'sidebar' },
    },
    {
      name: 'fotoPrincipal',
      type: 'upload',
      relationTo: 'fotos',
      label: 'Foto principal',
      admin: {
        description:
          'Escolha uma foto já carregada em "Fotos" (ou carregue uma nova). Sem foto, o site mostra "Foto a substituir".',
      },
    },
    {
      name: 'ordem',
      type: 'number',
      label: 'Ordem',
      required: true,
      defaultValue: 10,
      admin: {
        position: 'sidebar',
        description: 'Número mais baixo aparece primeiro (1, 2, 3…).',
      },
    },
    {
      name: 'destaque',
      type: 'checkbox',
      label: 'Destacar na página inicial',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Mostra este serviço em maior destaque.' },
    },
    {
      name: 'revisto',
      type: 'checkbox',
      label: 'Texto confirmado pela empresa',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'Os textos iniciais são exemplos. Marque depois de ler e corrigir o serviço em todas as línguas.',
      },
    },
    {
      name: 'mensagemWhatsapp',
      type: 'textarea',
      label: 'Mensagem WhatsApp pré-escrita',
      localized: true,
      admin: {
        description:
          'Texto que já aparece escrito quando o cliente carrega em "WhatsApp" na página deste serviço. Traduza para cada língua.',
      },
    },
  ],
}
