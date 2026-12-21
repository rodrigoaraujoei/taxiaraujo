import type { GlobalConfig } from 'payload'

import { publicRead } from '../access/roles'
import { revalidateSite } from '../lib/revalidate'

/**
 * Real fleet numbers for the "100% elétrico" section. Every number needs a source and a date
 * (EU Directive 2024/825: no vague environmental claims). Empty = the section is hidden.
 */
export const Frota: GlobalConfig = {
  slug: 'frota',
  label: 'Frota 100% elétrica',
  admin: {
    group: 'Configuração',
    description:
      'Números reais da frota. Cada número precisa de fonte e data. Não escreva "verde", "eco" nem "sustentável". Se estiver tudo vazio, a secção não aparece no site.',
  },
  access: { read: publicRead },
  custom: { totp: { disableAccessWrapper: { read: true } } },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    {
      name: 'veiculosEletricos',
      type: 'number',
      label: 'Número de veículos 100% elétricos',
      min: 0,
      admin: { description: 'Quantos carros elétricos a empresa tem hoje.' },
    },
    {
      name: 'veiculos',
      type: 'array',
      label: 'Modelos da frota (opcional)',
      labels: { singular: 'Veículo', plural: 'Veículos' },
      fields: [
        { name: 'modelo', type: 'text', label: 'Modelo', required: true },
        {
          name: 'lugares',
          type: 'number',
          label: 'Lugares para passageiros',
          min: 1,
        },
      ],
      admin: { description: 'Ex.: Kia EV3, 4 lugares. Sem matrículas.' },
    },
    {
      name: 'numeros',
      type: 'array',
      label: 'Números com fonte',
      labels: { singular: 'Número', plural: 'Números' },
      admin: {
        description:
          'Ex.: "km percorridos em 2026: 85 000", fonte "contadores dos carros", data 31/12/2026.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'rotulo', type: 'text', label: 'O que é', localized: true, required: true },
            { name: 'valor', type: 'text', label: 'Valor', required: true },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'fonte',
              type: 'text',
              label: 'Fonte',
              required: true,
              admin: { description: 'De onde vem o número.' },
            },
            {
              name: 'dataFonte',
              type: 'date',
              label: 'Data',
              required: true,
              admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' } },
            },
          ],
        },
      ],
    },
  ],
}
