import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { s3Storage } from '@payloadcms/storage-s3'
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
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseUrl = process.env.DATABASE_URL || 'file:./taxiaraujo.db'

/**
 * Postgres in production (Railway), SQLite on the developer's PC so nothing has to be installed.
 * Production schema changes go through migrations (`npm run payload migrate:create`), see README.
 */
const db = databaseUrl.startsWith('postgres')
  ? postgresAdapter({
      // Fail with a clear error in the logs instead of waiting forever for an unreachable database.
      pool: { connectionString: databaseUrl, connectionTimeoutMillis: 15_000 },
      // Never change the production schema on the fly (e.g. when running a seed from the PC):
      // only migrations do that.
      push: false,
      migrationDir: path.resolve(dirname, 'migrations'),
      // Pending migrations run when the site starts in production (no separate CLI step).
      prodMigrations: migrations,
    })
  : sqliteAdapter({ client: { url: databaseUrl } })

/**
 * Email (notifications of contact requests). Only on when SMTP_HOST is set (.env locally,
 * Railway variables in production); otherwise Payload writes emails to the console.
 * Hostinger: smtp.hostinger.com, port 465 (SSL).
 */
const smtpPort = Number(process.env.SMTP_PORT || 465)
const email = process.env.SMTP_HOST
  ? nodemailerAdapter({
      defaultFromAddress: process.env.SMTP_FROM || process.env.SMTP_USER || '',
      defaultFromName: 'Táxi Araújo',
      transportOptions: {
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      },
    })
  : undefined

/**
 * Photo files. On Railway they go to a Storage Bucket (S3-compatible) when S3_BUCKET is set:
 * the server's own disk is wiped on every deploy. Without it, files stay on disk (./fotos, or
 * UPLOADS_DIR on a Railway volume). See README, "Fotos em produção".
 */
const photoStorage = s3Storage({
  enabled: Boolean(process.env.S3_BUCKET),
  // Same database columns with or without a bucket, so one set of migrations fits both.
  alwaysInsertFields: true,
  collections: { fotos: true },
  bucket: process.env.S3_BUCKET || '',
  config: {
    endpoint: process.env.S3_ENDPOINT || undefined,
    region: process.env.S3_REGION || 'auto',
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
    },
  },
})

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
  email,
  sharp,
  plugins: [
    photoStorage,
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
