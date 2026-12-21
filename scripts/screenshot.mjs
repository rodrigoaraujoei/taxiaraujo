// Full-page screenshots at 375 and 1440 px (or the widths given with --widths=375,768).
// Usage: node scripts/screenshot.mjs <path or URL> [label] [--widths=375,1440]
// Output: temporary screenshots/screenshot-N[-label]-<width>.png (numbered, never overwritten).
// Also reports console errors and horizontal scroll.
import { mkdirSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright'

const args = process.argv.slice(2)
const widthsArg = args.find((a) => a.startsWith('--widths='))
const [target = '/', label] = args.filter((a) => !a.startsWith('--'))
const widths = widthsArg ? widthsArg.slice(9).split(',').map(Number) : [375, 1440]
// Git Bash turns "/fr" into "C:/Program Files/Git/fr": undo that, and allow "fr/services" without the slash.
const path = target.replace(/^[A-Za-z]:\/Program Files\/Git/, '').replace(/^(?!\/)/, '/')
const url = target.startsWith('http') ? target : `http://localhost:3000${path}`

const dir = 'temporary screenshots'
mkdirSync(dir, { recursive: true })
const used = readdirSync(dir)
  .map((f) => Number(/^screenshot-(\d+)/.exec(f)?.[1] ?? 0))
  .reduce((a, b) => Math.max(a, b), 0)
const n = used + 1

const browser = await chromium.launch()
const problems = []
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  page.on(
    'console',
    (m) => m.type() === 'error' && problems.push(`${width}px console: ${m.text()}`),
  )
  page.on('pageerror', (e) => problems.push(`${width}px error: ${e.message}`))
  await page.goto(url, { waitUntil: 'networkidle' })
  // Scroll through the page so scroll-triggered reveals run before the full-page capture.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(1500)
  const file = join(dir, `screenshot-${n}${label ? `-${label}` : ''}-${width}.png`)
  await page.screenshot({ path: file, fullPage: true })
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
  if (scrollWidth > width) problems.push(`${width}px: horizontal scroll (${scrollWidth}px)`)
  console.log(file)
  await page.close()
}
await browser.close()
console.log(problems.length ? problems.join('\n') : 'No console errors, no horizontal scroll.')
