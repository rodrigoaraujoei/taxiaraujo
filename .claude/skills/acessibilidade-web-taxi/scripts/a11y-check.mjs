// Accessibility check for each language version of the site.
// Usage: node a11y-check.mjs [baseUrl] [path:lang ...]
// Example: node a11y-check.mjs http://localhost:3000 /:pt-PT /en/:en /fr/:fr /it/:it
// Needs: npm i -D playwright @axe-core/playwright && npx playwright install chromium
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { writeFileSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:3000';
const pairs = process.argv.slice(3).length
  ? process.argv.slice(3)
  : ['/:pt-PT', '/en/:en', '/fr/:fr', '/it/:it'];
const viewports = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'desktop', width: 1280, height: 800 },
];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// Optional: CHROME_PATH=/path/to/chrome to use an existing browser.
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const report = [];
let failures = 0;

for (const pair of pairs) {
  const i = pair.lastIndexOf(':');
  const path = pair.slice(0, i);
  const lang = pair.slice(i + 1);
  const url = new URL(path, base).href;

  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    const res = await page.goto(url, { waitUntil: 'networkidle' });
    const issues = [];

    if (!res || !res.ok()) issues.push(`HTTP ${res ? res.status() : 'no response'}`);

    const facts = await page.evaluate(() => ({
      lang: document.documentElement.getAttribute('lang') || '',
      title: document.title.trim(),
      hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.hreflang),
      skip: !!document.querySelector('a[href="#main"], a[href="#content"]'),
      main: !!document.querySelector('main'),
      tel: !!document.querySelector('a[href^="tel:"]'),
      h1: document.querySelectorAll('h1').length,
      scrollX: document.documentElement.scrollWidth > window.innerWidth + 1,
    }));

    if (facts.lang.toLowerCase() !== lang.toLowerCase()) issues.push(`html lang is "${facts.lang}", expected "${lang}"`);
    if (!facts.title) issues.push('empty <title>');
    if (facts.hreflang.length < pairs.length) issues.push(`only ${facts.hreflang.length} hreflang links, expected ${pairs.length}+`);
    if (!facts.skip) issues.push('no skip link to #main');
    if (!facts.main) issues.push('no <main>');
    if (!facts.tel) issues.push('no tel: link');
    if (facts.h1 !== 1) issues.push(`${facts.h1} <h1> elements, expected 1`);
    if (facts.scrollX) issues.push(`horizontal scroll at ${vp.width}px`);

    const axe = await new AxeBuilder({ page }).withTags(tags).analyze();
    for (const v of axe.violations) {
      issues.push(`[axe ${v.impact}] ${v.id}: ${v.help} (${v.nodes.length}x) ${v.helpUrl}`);
    }

    failures += issues.length;
    report.push({ url, lang, viewport: vp.name, issues, axeViolations: axe.violations });
    console.log(`\n${issues.length ? '✗' : '✓'} ${url} [${lang}] ${vp.name}`);
    for (const line of issues) console.log(`  - ${line}`);
    await context.close();
  }
}

await browser.close();
writeFileSync('a11y-report.json', JSON.stringify(report, null, 2));
console.log(`\n${failures} issue(s). Full report: a11y-report.json`);
process.exit(failures ? 1 : 0);
