import { chromium } from 'playwright'
const b = await chromium.launch()
const label = (p) =>
  p.evaluate(() => {
    const e = document.activeElement
    return `${e.tagName.toLowerCase()} "${(e.getAttribute('aria-label') || e.textContent || e.getAttribute('alt') || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`
  })
// Desktop tab order
let p = await b.newPage({ viewport: { width: 1440, height: 900 } })
await p.goto('http://localhost:3000/fr/services', { waitUntil: 'networkidle' })
const order = []
for (let i = 0; i < 8; i++) {
  await p.keyboard.press('Tab')
  order.push(await label(p))
}
console.log('Desktop, ordem do Tab:\n  ' + order.join('\n  '))
// Language menu: open, focus on current, Escape returns focus
await p.focus('button[aria-controls]')
await p.keyboard.press('Enter')
console.log('Idioma aberto, foco em:', await label(p))
await p.keyboard.press('Escape')
console.log(
  'Depois de Esc, foco em:',
  await label(p),
  '| expanded =',
  await p.getAttribute('button[aria-controls]', 'aria-expanded'),
)
// Switch language keeps the page
await p.keyboard.press('Enter')
await p.click('a[hreflang="it"]')
await p.waitForURL('**/it/**')
console.log('Mudar para Italiano em /fr/services ->', new URL(p.url()).pathname)
await p.close()
// Mobile menu
p = await b.newPage({ viewport: { width: 375, height: 800 } })
await p.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
const mob = []
for (let i = 0; i < 4; i++) {
  await p.keyboard.press('Tab')
  mob.push(await label(p))
}
console.log('Mobile, ordem do Tab:\n  ' + mob.join('\n  '))
await p.keyboard.press('Enter')
console.log('Menu aberto:', (await p.getAttribute('#mobile-menu', 'hidden')) === null)
await p.keyboard.press('Escape')
console.log(
  'Esc fecha:',
  (await p.getAttribute('#mobile-menu', 'hidden')) !== null,
  '| foco em:',
  await label(p),
)
// Skip link
await p.goto('http://localhost:3000/', { waitUntil: 'networkidle' })
await p.keyboard.press('Tab')
await p.keyboard.press('Enter')
console.log('Skip link leva a:', await p.evaluate(() => document.activeElement.id))
await b.close()
