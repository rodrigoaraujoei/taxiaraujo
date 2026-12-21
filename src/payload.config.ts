import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { pt } from '@payloadcms/translations/languages/pt'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { payloadTotp } from 'payload-totp'
import { fileURLToPath } from 'url'

import { ptPTAdmin } from './admin/ptPT'
import { Fotos } from './collections/Fotos'
import { PedidosContacto } from './collections/PedidosContacto'
import { Servicos } from './collections/Servicos'
import { Tarifas } from './collections/Tarifas'
import { Testemunhos } from './collections/Testemunhos'
import { Users } from './collections/Users'
import { Definicoes } from './globals/Definicoes'
import { Frota } from './globals/Frota'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseUrl = process.env.DATABASE_URL || 'file:./taxiaraujo.db'

/**
 * Postgres in production (Railway), SQLite on the developer's PC so nothing has to be installed.
 * Production schema changes go through migrations (`npm run payload migrate:create`), see README.
 */
const db = databaseUrl.startsWith('postgres')
  ? postgresAdapter({
      pool: { connectionString: databaseUrl },
      migrationDir: path.resolve(dirname, 'migrations'),
    })
  : sqliteAdapter({ client: { url: databaseUrl } })

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Táxi Araújo' },
    dateFormat: 'dd/MM/yyyy HH:mm',
    components: {
      graphics: {
        Logo: '/admin/graphics#Logo',
        Icon: '/admin/graphics#Icon',
      },
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  // The admin panel is in Portuguese for the editor.
  i18n: {
    supportedLanguages: { pt },
    fallbackLanguage: 'pt',
  },
  // Content is translated into the six site languages; PT is the default.
  localization: {
    locales: [
      { code: 'pt', label: 'Português' },
      { code: 'en', label: 'English' },
      { code: 'fr', label: 'Français' },
      { code: 'it', label: 'Italiano' },
      { code: 'de', label: 'Deutsch' },
      { code: 'es', label: 'Español' },
    ],
    defaultLocale: 'pt',
    fallback: true,
  },
  collections: [Servicos, Fotos, Testemunhos, Tarifas, PedidosContacto, Users],
  globals: [Definicoes, Frota],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db,
  sharp,
  plugins: [
    // 2FA with an authenticator app (Google Authenticator, Microsoft Authenticator…).
    // Every account must set it up after the first login. Keep this plugin last.
    payloadTotp({
      collection: 'users',
      forceSetup: true,
      forceWhiteBackgroundOnQrCode: true,
      totp: { issuer: 'Táxi Araújo' },
      // Only for automated tests on the developer's PC; never set this on Railway.
      disabled: process.env.TOTP_DISABLED === 'true' && process.env.NODE_ENV !== 'production',
    }),
    // European Portuguese wording for the admin (only changes text, so it can follow the 2FA plugin).
    ptPTAdmin,
  ],
})
