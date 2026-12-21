import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminField, isAdminOrSelf, isAdminUser } from '../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilizador', plural: 'Utilizadores' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Administração',
    description: 'Contas de quem entra neste painel. Só o Admin vê e gere esta lista.',
    // The Editora does not see this menu entry at all.
    hidden: ({ user }) => !isAdminUser(user),
  },
  auth: {
    // Lock the account for 15 minutes after 5 wrong passwords (or 5 wrong 2FA codes).
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' },
  },
  access: {
    // Creating the very first account goes through Payload's own "create first user" screen.
    create: isAdmin,
    read: isAdminOrSelf,
    // Everyone can change their own name and password; only the Admin changes other accounts.
    update: isAdminOrSelf,
    delete: isAdmin,
    unlock: isAdmin,
    admin: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    beforeChange: [
      // The first account ever created is always an Admin, so nobody can lock themselves out.
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        if (totalDocs === 0) return { ...data, role: 'admin' }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nome',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      label: 'Papel',
      required: true,
      defaultValue: 'editora',
      saveToJWT: true,
      options: [
        { label: 'Admin (tudo, incluindo contas)', value: 'admin' },
        { label: 'Editora (conteúdos do site)', value: 'editora' },
      ],
      admin: {
        description: 'A Editora gere fotos, serviços, textos, tarifas, testemunhos e pedidos.',
        // Hidden on the "create first account" screen: that account is always Admin.
        condition: (_data, _sibling, { user }) => Boolean(user),
      },
      // Only the Admin can give or change a role (an Editora cannot promote herself).
      access: { create: isAdminField, update: isAdminField },
    },
  ],
}
