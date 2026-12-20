// Builds the site in 4 languages from src/ templates and i18n/*.json.
// Usage: node build-i18n.mjs   (or: npm run build)
//
// Edit text in i18n/<lang>.json and markup in src/, never in the generated pages:
//   PT  -> ./index.html, ./servicos.html, ...   (root, same URLs as before)
//   EN  -> ./en/...   FR -> ./fr/...   IT -> ./it/...
//
// Template syntax:
//   {{t:key.path}}  translated text from i18n/<lang>.json (missing key = build error)
//   {{> name}}      include src/partials/name.html
//   {{lang}} {{base}} {{langSwitch}} {{alternates}} {{formI18n}}
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const SITE = 'https://www.taxiaraujo.com/';

const languages = [
  { code: 'pt', htmlLang: 'pt-PT', dir: '', label: 'PT', name: 'Português', flag: 'pt' },
  { code: 'en', htmlLang: 'en', dir: 'en/', label: 'EN', name: 'English', flag: 'gb' },
  { code: 'fr', htmlLang: 'fr', dir: 'fr/', label: 'FR', name: 'Français', flag: 'fr' },
  { code: 'it', htmlLang: 'it', dir: 'it/', label: 'IT', name: 'Italiano', flag: 'it' },
];

const pages = readdirSync(join(root, 'src')).filter((f) => f.endsWith('.html'));
const partial = (name) => readFileSync(join(root, 'src/partials', `${name}.html`), 'utf8').replace(/\n$/, '');
const dicts = Object.fromEntries(
  languages.map((l) => [l.code, JSON.parse(readFileSync(join(root, 'i18n', `${l.code}.json`), 'utf8'))]),
);

// French typography: non-breaking space before : ; ! ? and in "10 %", "24 h".
const frTypo = (s) =>
  s.replace(/ ([:;!?])/g, '\u00a0$1').replace(/(\d) (%|h\b)/g, '$1\u00a0$2');

const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function lookup(dict, key, lang, page) {
  const value = key.split('.').reduce((o, k) => (o == null ? o : o[k]), dict);
  if (typeof value !== 'string') throw new Error(`[${lang}] missing translation "${key}" (src/${page})`);
  return lang === 'fr' ? frTypo(value) : value;
}

// Page URL relative to a language folder, and absolute for hreflang.
const pageUrl = (l, page) => `${l.dir}${page === 'index.html' ? '' : page}`;

const CHEVRON =
  '<svg class="lang-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';

// Language dropdown: the button shows the current flag + code; the list shows
// each flag + language name written in its own language (lang/hreflang set).
function langSwitch(current, page) {
  const up = current.dir ? '../' : '';
  const label = escAttr(lookup(dicts[current.code], 'nav.language', current.code, page));
  const items = languages
    .map((l) => {
      const href = `${up}${l.dir}${page}`;
      const cur = l.code === current.code ? ' aria-current="true"' : '';
      return `                            <li><a href="${href}" lang="${l.htmlLang}" hreflang="${l.htmlLang}"${cur}><img src="${up}img/flags/${l.flag}.svg" alt="" width="24" height="18"><span class="lang-name">${l.name}</span></a></li>`;
    })
    .join('\n');
  return `                    <nav class="lang-switch" aria-label="${label}">
                        <button type="button" class="lang-toggle" aria-expanded="false" aria-controls="lang-list"><img src="${up}img/flags/${current.flag}.svg" alt="" width="22" height="16"><span class="lang-code"><span class="sr-only">${label}: </span>${current.label}</span>${CHEVRON}</button>
                        <ul class="lang-menu" id="lang-list">
${items}
                        </ul>
                    </nav>`;
}

function alternates(page) {
  const links = languages.map(
    (l) => `        <link rel="alternate" hreflang="${l.htmlLang}" href="${SITE}${pageUrl(l, page)}">`,
  );
  links.push(`        <link rel="alternate" hreflang="x-default" href="${SITE}${pageUrl(languages[0], page)}">`);
  return links.join('\n');
}

let count = 0;
for (const l of languages) {
  const dict = dicts[l.code];
  for (const page of pages) {
    let html = readFileSync(join(root, 'src', page), 'utf8');
    html = html.replace(/\{\{> (\w+)\}\}/g, (_, name) => partial(name));
    html = html
      .replace(/\{\{t:([\w.]+)\}\}/g, (_, key) => lookup(dict, key, l.code, page))
      .replace(/\{\{lang\}\}/g, l.htmlLang)
      .replace(/\{\{base\}\}/g, l.dir ? '../' : '')
      .replace(/\{\{siteUrl\}\}/g, SITE + l.dir)
      .replace(/\{\{langSwitch\}\}/g, () => langSwitch(l, page))
      .replace(/\{\{alternates\}\}/g, () => alternates(page))
      .replace(/\{\{formI18n\}\}/g, () =>
        JSON.stringify(
          Object.fromEntries(Object.keys(dict.form).map((k) => [k, lookup(dict, `form.${k}`, l.code, page)])),
        ).replace(/</g, '\\u003c'),
      );
    const leftover = html.match(/\{\{[^}]*\}\}/);
    if (leftover) throw new Error(`[${l.code}] unknown placeholder ${leftover[0]} in src/${page}`);

    const outDir = join(root, l.dir);
    mkdirSync(outDir, { recursive: true });
    const note = `<!-- Generated by build-i18n.mjs from src/${page} and i18n/${l.code}.json. Do not edit. -->`;
    writeFileSync(join(outDir, page), html.replace(/^(<!DOCTYPE html>\n)/i, `$1${note}\n`));
    count++;
  }
}
console.log(`Built ${count} pages (${pages.length} pages x ${languages.length} languages).`);
