import type { CollectionConfig } from 'payload'

import { publicRead } from '../access/roles'
import { revalidateSite } from '../lib/revalidate'

export const Tarifas: CollectionConfig = {
  slug: 'tarifas',
  labels: { singular: 'Tarifa de referência', plural: 'Tarifas de referência' },
  defaultSort: 'ordem',
  admin: {
    useAsTitle: 'destino',
    defaultColumns: ['servico', 'origem', 'destino', 'precoAPartirDe'],
    group: 'Conteúdo do site',
    description:
      'Opcional. Preços "a partir de" para trajetos comuns. Se não houver nenhuma, a tabela não aparece no site.',
  },
  access: { read: publicRead },
  custom: { totp: { disableAccessWrapper: { read: true } } },
  hooks: {
    afterChange: [() => revalidateSite()],
    afterDelete: [() => revalidateSite()],
  },
  fields: [
    {
      name: 'servico',
      type: 'relationship',
      relationTo: 'servicos',
      label: 'Serviço',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'origem',
          type: 'text',
          label: 'Origem',
          localized: true,
          required: true,
          admin: { description: 'Ex.: Viana do Castelo.' },
        },
        {
          name: 'destino',
          type: 'text',
          label: 'Destino',
          localized: true,
          required: true,
          admin: { description: 'Ex.: Aeroporto do Porto.' },
        },
      ],
    },
    {
      name: 'precoAPartirDe',
      type: 'number',
      label: 'Preço "a partir de" (€)',
      required: true,
      min: 0,
      admin: { step: 0.5, description: 'Só o número, ex.: 45. O site escreve "a partir de 45 €".' },
    },
    {
      name: 'notas',
      type: 'textarea',
      label: 'Notas (opcional)',
      localized: true,
      admin: { description: 'Ex.: "Preço para até 4 pessoas. Noite e fins de semana: consulte."' },
    },
    {
      name: 'ordem',
      type: 'number',
      label: 'Ordem',
      defaultValue: 10,
      admin: { position: 'sidebar' },
    },
  ],
}
