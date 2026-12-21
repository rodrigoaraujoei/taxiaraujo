import { chromium } from 'playwright'
const out = process.argv[2]
const b = await chromium.launch()
const errors = []
async function shot(path, w, name, fn) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } })
  p.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`))
  p.on('pageerror', (e) => errors.push(`${name}: ${e.message}`))
  await p.goto('http://localhost:3000' + path, { waitUntil: 'networkidle' })
  if (fn) await fn(p)
  await p.screenshot({ path: `${out}/f1-${name}.png`, fullPage: !fn })
  const sw = await p.evaluate(() => document.documentElement.scrollWidth)
  if (sw > w) errors.push(`${name}: horizontal scroll ${sw}px > ${w}px`)
  await p.close()
}
await shot('/', 1440, 'pt-home-1440')
await shot('/', 375, 'pt-home-375')
await shot('/en/contact', 375, 'en-contact-375')
await shot('/fr/services', 1440, 'fr-services-1440')
await shot('/fr/services', 375, 'fr-services-375')
await shot('/it/servizi', 768, 'it-services-768')
await shot('/fr/services', 375, 'fr-menu-open-375', async (p) => {
  await p.click('button[aria-controls="mobile-menu"]')
})
await shot('/fr/services', 1440, 'fr-lang-open-1440', async (p) => {
  await p.click('button[aria-expanded]')
  await p.waitForTimeout(300)
})
await shot('/', 1440, 'pt-focus-1440', async (p) => {
  for (let i = 0; i < 3; i++) await p.keyboard.press('Tab')
})
console.log(errors.length ? errors.join('\n') : 'sem erros na consola nem scroll horizontal')
await b.close()
