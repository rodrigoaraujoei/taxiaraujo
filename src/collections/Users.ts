import type { CollectionConfig } from 'payload'

// Fase 1: login by email + password with lockout. Roles (Admin / Editora) and 2FA come in Fase 2.
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilizador', plural: 'Utilizadores' },
  admin: {
    useAsTitle: 'email',
    group: 'Administração',
  },
  auth: {
    // Lock the account for 15 minutes after 5 wrong passwords.
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nome',
      required: true,
    },
  ],
}
