---
name: acessibilidade-web-taxi
description: Accessibility (WCAG 2.2 AA) and multilingual (PT-PT, EN, FR, IT, DE, ES) rules for a taxi company website. Use whenever building, editing or reviewing any page, component, form or copy of the site, and before declaring frontend work done.
---

# Accessibility + multilingual skill (taxi website)

Target: **WCAG 2.2 level AA** (the standard behind EN 301 549 and the European Accessibility Act) in **six languages: PT-PT (default), EN, FR, IT, DE, ES** (DE and ES added later; `references/strings.md` covers the first four, take DE/ES from `src/i18n/messages/{de,es}.json`).

Users include tourists on phones in the street, older people, people with low vision, wheelchair users and people who cannot or do not want to use a form. The two most important tasks on every page: **call a taxi** and **request a booking**. Both must work by keyboard, by screen reader, at 200% zoom and in all site languages.

## Workflow (every task)
1. Read `references/strings.md` and reuse those strings. Never invent a new translation for an existing key.
2. Build with semantic HTML first; add ARIA only when no native element exists.
3. Apply the checklist below.
4. Run `node .claude/skills/acessibilidade-web-taxi/scripts/a11y-check.mjs` (setup at the end) on every language version.
5. Do the manual checks (keyboard, zoom, screen reader spot check).
6. Report: pages checked, violations fixed, anything left (with WCAG criterion).

## 1. Multilingual structure
- One URL per language: `/` or `/pt/` (PT-PT), `/en/`, `/fr/`, `/it/`. Never switch language only with JS on the same URL.
- `<html lang="pt-PT">`, `lang="en"`, `lang="fr"`, `lang="it"` on each version. A phrase in another language inside a page gets its own `lang` (e.g. `<span lang="en">`).
- In `<head>` of every version: `<link rel="alternate" hreflang="pt-PT|en|fr|it|de|es" href="...">` for all of them, plus `hreflang="x-default"` pointing to PT.
- Translate everything: visible text, `alt`, `aria-label`, `title`, `<title>`, meta description, form errors, success messages, `placeholder`, PDF/links labels, cookie banner.
- Do not use machine translation without review. Mark new untranslated keys as `[TODO-FR]` etc. and list them in the report.

### Language switcher
- A `<nav aria-label="{language}">` with real links, not a `<select>` that navigates on change.
- Each option is written **in its own language**: Português, English, Français, Italiano. Each link has `lang` and `hreflang` set (`<a href="/fr/" lang="fr" hreflang="fr">Français</a>`).
- Current language: `aria-current="page"` (or `"true"`) and a visible style that is not colour alone.
- **No flags** (flags are countries, not languages; PT is also Brazil, EN is UK/US/IE).
- Switching language keeps the user on the equivalent page, not the home page.
- Place it in the header, reachable within the first few Tab stops.

### Text and formats
- FR and IT copy is often 15 to 30% longer than EN. Never fix widths or heights on text containers; test buttons and the menu in FR.
- FR typography: non-breaking space before `: ; ! ?` and in `100 %`. Quotes « » in FR, « » or " " in PT, " " in EN, « » in IT.
- Phone in international format everywhere: visible `926 045 402` (PT) or `+351 926 045 402` (EN/FR/IT), link `tel:+351926045402`.
- Dates and times: 24h clock in all site languages (`14:30`), date `20/12/2026` (PT/FR/IT/ES), `20.12.2026` (DE), `20 Dec 2026` (EN). Prices: `12,50 €` (PT/FR/IT/DE/ES), `€12.50` (EN). DE: formal "Sie", `100 %` with a space. ES: "usted".
- Tone: PT-PT formal (você implied, "Contacte-nos"), FR "vous", IT "tu" (as in `strings.md`), EN plain.

## 2. Taxi-specific must-haves
- **Call button** visible on every page, at the top on mobile, as `<a href="tel:+351...">` with text that includes the number (not an icon alone). Minimum 48x48 px.
- Optional sticky call bar on mobile: must not cover content, focus, or form errors (add bottom padding to `body`), and must not appear over the cookie banner.
- **Booking form:**
  - Every field has a visible `<label>` (placeholder is never a label).
  - Correct `type` and `autocomplete`: `name`, `tel`, `email`, `street-address`; `inputmode="tel"` for phone.
  - Required fields: `required` + the word in the label (`obrigatório`), not only `*` or colour.
  - Errors: text next to the field linked with `aria-describedby`, `aria-invalid="true"`, and an error summary at the top that receives focus, with links to each field. Do not clear what the user typed.
  - Success: message in a region with `role="status"`, focus moved to it.
  - No time limits; if one is needed, warn and allow extension.
  - No CAPTCHA puzzle without an accessible alternative (prefer honeypot / rate limiting).
  - Date/time: native `<input type="date">` / `type="time"` or a fully keyboard-accessible picker. Always allow typing.
- **Wheelchair / accessible vehicle info:** state clearly whether an adapted vehicle is available and how to request it (checkbox in the form + text). Use the string `wheelchair` from `strings.md`.
- **Maps:** an embedded map is never the only way to get the address. Write the address as text, add a "Get directions" link, give the `<iframe>` a translated `title`.
- **Prices/tariffs:** in a real `<table>` with `<caption>` and `<th scope>`, not an image.
- **Contact alternatives:** phone, email and (if used) WhatsApp. Not everyone can phone (deaf users) or fill a form.

## 3. WCAG 2.2 AA checklist
**Structure**
- Landmarks: `header`, `nav` (each with a translated `aria-label` if more than one), `main id="main"`, `footer`.
- First focusable element: skip link to `#main` ("Saltar para o conteúdo"), visible on focus.
- One `h1` per page; headings in order without skipping levels.
- Unique, translated `<title>` per page: `Page · Táxi Araújo`.

**Perceivable**
- Text contrast 4.5:1; large text (24px, or 18.66px bold) and UI parts/icons/focus rings 3:1. Brand blue `#2EA3C9` on white is about 2.9:1: use it for large text, icons and surfaces only; use the darker `#1B7A99` (or ink `#342E2C`) for small text and links. White text on `#2EA3C9` also fails for small text.
- Never convey meaning by colour alone (errors, current page, available/unavailable).
- Every meaningful image has a translated `alt`; decorative images `alt=""`; logos `alt="Táxi Araújo"`. No text inside images.
- Video: captions in all site languages, no autoplay with sound; autoplaying motion longer than 5 s needs a pause button.
- Reflow: no horizontal scroll at 320 px width / 400% zoom. Text resizes to 200% without loss.
- Text spacing: layout survives line-height 1.5, letter-spacing 0.12em, word-spacing 0.16em.

**Operable**
- Everything works with keyboard only; visible focus (2px+ outline, 3:1 contrast) on every interactive element; no keyboard traps.
- Focus not obscured by sticky header/call bar (use `scroll-padding-top`).
- Target size at least 24x24 px (WCAG 2.2), aim for 44 to 48 px on mobile, especially call and submit.
- Mobile menu: `<button aria-expanded aria-controls>` with translated label; Escape closes it and returns focus to the button.
- Modals: `<dialog>` with `showModal()`, focus moves inside, Escape closes, focus returns.
- No drag-only interactions (WCAG 2.5.7). No content that flashes more than 3 times per second.
- Respect `prefers-reduced-motion: reduce`: disable parallax, auto carousels, smooth scroll.
- Links that open a new tab say so in text (string `new_tab`). Avoid it unless needed.

**Understandable**
- Plain language: short sentences, verbs first ("Peça um táxi", "Book a taxi").
- Consistent navigation and consistent placement of help/contact on every page (WCAG 3.2.6).
- Do not ask for the same information twice in a flow (WCAG 3.3.7).
- No cognitive tests to log in (WCAG 3.3.8), if accounts ever exist.

**Robust**
- Valid HTML, unique `id`s, native elements over `div` + click handlers.
- Name, role, value correct for custom widgets; test with a screen reader.
- Cookie banner: keyboard reachable, translated, does not block the skip link or the call button, "reject" as easy as "accept".

## 4. Testing
Automated (catches about a third of issues, never enough alone):
```bash
npm i -D playwright @axe-core/playwright
npx playwright install chromium
node .claude/skills/acessibilidade-web-taxi/scripts/a11y-check.mjs http://localhost:3000 /:pt-PT /en/:en /fr/:fr /it/:it
```
It runs axe (WCAG 2.0 to 2.2 A/AA rules) at 375 px and 1280 px, checks `lang`, `<title>`, `hreflang`, skip link and `tel:` link, writes `a11y-report.json` and exits 1 on any violation. Adjust the path:lang pairs to the real URLs.

Manual (always):
- [ ] Tab through each page: order logical, focus always visible, skip link works, no trap.
- [ ] Complete the booking form by keyboard only, with errors, in PT and FR.
- [ ] Zoom 200% and a 320 px viewport: no overlap, no horizontal scroll.
- [ ] Screen reader spot check (NVDA on Windows or VoiceOver on Mac/iPhone): page title, language announced correctly, form labels and errors read.
- [ ] Check FR and IT pages for text overflow in buttons, menu and cards.
- [ ] `prefers-reduced-motion` on: nothing moves on its own.

## 5. Accessibility statement
Add a page linked from the footer in all site languages (string `a11y_statement`): target standard (WCAG 2.2 AA), date of last review, known issues, and a contact (email + phone) to report problems.

Legal note for the report (do not put on the site as legal advice): the European Accessibility Act has applied since 28 June 2025 to some private services (e.g. e-commerce, some passenger transport services). Microenterprises providing services (fewer than 10 employees and turnover or balance sheet up to 2 M€) are exempt from its service requirements. Whether it applies to this company is the owner's call; building to WCAG 2.2 AA is good practice either way.

## Done means
- 0 axe violations in all site languages at both widths.
- Manual checklist ticked.
- No `[TODO-xx]` strings left, or they are listed for the user.
