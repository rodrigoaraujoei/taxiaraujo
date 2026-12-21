import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { pt } from '@payloadcms/translations/languages/pt'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Users } from './collections/Users'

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
    importMap: { baseDir: path.resolve(dirname) },
  },
  // The admin panel is in Portuguese for the editor.
  i18n: {
    supportedLanguages: { pt },
    fallbackLanguage: 'pt',
  },
  // Content is translated into the four site languages; PT is the default.
  localization: {
    locales: [
      { code: 'pt', label: 'Português' },
      { code: 'en', label: 'English' },
      { code: 'fr', label: 'Français' },
      { code: 'it', label: 'Italiano' },
    ],
    defaultLocale: 'pt',
    fallback: true,
  },
  collections: [Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db,
  sharp,
  plugins: [],
})
