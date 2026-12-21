import type { CollectionConfig, Field } from 'payload'

import { isAdmin, isAdminField, isLoggedIn } from '../access/roles'

/** The customer's data is read-only in the admin; only the Admin could ever correct it. */
const readOnly = (field: Field): Field =>
  ({
    ...field,
    access: { update: isAdminField },
    admin: { ...('admin' in field ? field.admin : {}), readOnly: true },
  }) as Field

export const PedidosContacto: CollectionConfig = {
  slug: 'pedidos-contacto',
  labels: { singular: 'Pedido de contacto', plural: 'Pedidos de contacto' },
  defaultSort: '-createdAt',
  admin: {
    useAsTitle: 'nome',
    defaultColumns: ['nome', 'servico', 'estado', 'lingua', 'createdAt'],
    group: 'Clientes',
    description:
      'Pedidos enviados pelo formulário do site. Responda ao cliente e mude o "Estado". Os dados do cliente não se editam.',
  },
  access: {
    // Only the site's own server creates requests (with the Local API); nobody creates them by hand.
    create: () => false,
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'estado',
      type: 'select',
      label: 'Estado',
      required: true,
      defaultValue: 'novo',
      options: [
        { label: 'Novo', value: 'novo' },
        { label: 'Respondido', value: 'respondido' },
        { label: 'Fechado', value: 'fechado' },
      ],
      admin: { position: 'sidebar' },
    },
    ...(
      [
        { name: 'nome', type: 'text', label: 'Nome', required: true },
        { name: 'telefone', type: 'text', label: 'Telefone' },
        { name: 'email', type: 'email', label: 'Email' },
        {
          name: 'servico',
          type: 'relationship',
          relationTo: 'servicos',
          label: 'Serviço pedido',
        },
        {
          type: 'row',
          fields: [
            { name: 'dataPretendida', type: 'text', label: 'Data pretendida' },
            { name: 'horaPretendida', type: 'text', label: 'Hora pretendida' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'origem', type: 'text', label: 'Origem (recolha)' },
            { name: 'destino', type: 'text', label: 'Destino' },
          ],
        },
        { name: 'passageiros', type: 'number', label: 'Passageiros' },
        {
          name: 'cadeiraRodas',
          type: 'checkbox',
          label: 'Precisa de veículo para cadeira de rodas',
        },
        { name: 'mensagem', type: 'textarea', label: 'Mensagem' },
        {
          name: 'lingua',
          type: 'select',
          label: 'Língua do site',
          options: [
            { label: 'Português', value: 'pt' },
            { label: 'English', value: 'en' },
            { label: 'Français', value: 'fr' },
            { label: 'Italiano', value: 'it' },
            { label: 'Deutsch', value: 'de' },
            { label: 'Español', value: 'es' },
          ],
          admin: { position: 'sidebar', description: 'Responda nesta língua.' },
        },
        {
          name: 'consentimento',
          type: 'checkbox',
          label: 'Aceitou o tratamento dos dados (RGPD)',
          admin: { position: 'sidebar' },
        },
      ] as Field[]
    ).map((field) =>
      field.type === 'row' ? { ...field, fields: field.fields.map(readOnly) } : readOnly(field),
    ),
  ],
}
