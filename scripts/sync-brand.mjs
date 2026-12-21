// Copies the brand files the browser needs from brand_assets/ (the source of truth)
// to public/brand/. Runs before `dev` and `build`; public/brand/ is not committed.
// Fonts are not copied: they are loaded with next/font/local straight from brand_assets/.
import { cpSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const from = join(root, 'brand_assets')
const to = join(root, 'public', 'brand')

rmSync(to, { recursive: true, force: true })
mkdirSync(to, { recursive: true })
for (const dir of ['logos/svg', 'logos/elementos/svg', 'favicon', 'social']) {
  cpSync(join(from, dir), join(to, dir), { recursive: true })
}
console.log('brand: brand_assets -> public/brand')
