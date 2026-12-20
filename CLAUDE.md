# CLAUDE.md: Frontend Website Rules

## 0. Before any code (every session)
1. If the `frontend-design` skill is available, invoke it before writing frontend code.
2. Read `brand_assets/` (logos, colors, fonts, style guides, images). Real assets always beat placeholders.
3. Decide the mode and say it in one line:
   - **Match mode**: a reference image was given. Reproduce it.
   - **Design mode**: no reference. Design from scratch with the guardrails in section 6.
4. If something important is missing (copy, sections, brand colors), ask once, then proceed with clearly marked placeholders like `[PHONE]`.
5. Use the acessibilidade-web-taxi skill (.claude/skills/acessibilidade-web-taxi/SKILL.md) for every page, component and form, and run its check before finishing.

## 1. Project defaults
- Single `index.html` unless told otherwise. Custom CSS in one `<style>` block, JS in one `<script>` block at the end of `<body>`.
- Tailwind v4 Play CDN, for development only:
  `<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>`
  Brand tokens go in `<style type="text/tailwindcss">` with `@theme { --color-brand: #...; }`.
  Before deploying, switch to a compiled build (`npx @tailwindcss/cli -i ./src/input.css -o ./dist/styles.css --minify`).
- `<html lang="...">` matches the copy language (e.g. `pt-PT`). Include `<meta name="viewport">`, `<title>`, `<meta name="description">`, a favicon, and Open Graph tags.
- Placeholder images: `https://placehold.co/WIDTHxHEIGHT`, only when `brand_assets/` has nothing suitable.
- Mobile-first. Must work at 375, 768, 1280 and 1440 px wide.

## 2. Local server
- Never screenshot a `file:///` URL. Always use `http://localhost:3000`.
- Before starting, check whether port 3000 already answers. If it does, reuse it. Never start a second instance.
- Start in the background: `node serve.mjs` (project root). Stop only the process you started.

## 3. Screenshot loop
- Command: `node screenshot.mjs http://localhost:3000 [label]`
  Output: `./temporary screenshots/screenshot-N[-label].png` (auto-incremented, never overwritten).
- Use `screenshot.mjs` as-is. If Puppeteer is missing, run `npm i -D puppeteer` in the project. Do not hard-code paths from another machine.
- Capture at least mobile (375) and desktop (1440). Full page, not just the fold.
- Open each PNG with the Read tool and inspect it.
- **Match mode:** compare against the reference, list concrete differences ("H1 is 32px, reference ~24px", "card gap 16px, should be 24px"), fix, re-screenshot. Minimum 2 rounds. Stop when no visible difference remains or the user says stop.
- **Design mode:** at least 1 review round against section 6 and section 7.
- Check: spacing, font size/weight/line-height, exact hex colors, alignment, radius, shadows, image crop, text wrapping, overflow, hover/focus states.

## 4. Match mode rules (reference given)
- Match layout, spacing, typography and color exactly.
- Do not add sections, features or content that are not in the reference.
- Do not "improve" the design. Section 6 does **not** apply here, except where brand assets define colors or fonts.
- Swap only content: placeholder images and generic copy, unless real assets/copy exist.

## 5. Brand rules
- If a palette is defined, use those exact values. Never invent brand colors.
- If a logo exists, use the file (SVG preferred). Never redraw or retype a logo.
- If brand fonts are defined, use them. Otherwise pick a pairing (section 6).
- Check contrast of brand colors used as text: if a brand color fails 4.5:1 on its background, use a darker shade of it for small text and keep the original for large text, icons and surfaces.

## 6. Design mode guardrails (no reference)
- **Color:** no default Tailwind palette (`blue-600`, `indigo-500`, ...). Start from the brand color and derive tints/shades. One primary accent, at most one secondary.
- **Type:** a distinct heading font and a body font (or one family with clearly different weights when the brand requires it). Large headings `tracking-[-0.02em]` to `-0.03em`, body line-height 1.6 to 1.7, body text at least 16px, line length about 60 to 75 characters.
- **Spacing:** one scale (e.g. 4, 8, 12, 16, 24, 32, 48, 64, 96, 128). No random values.
- **Depth:** three levels (base, elevated, floating). Shadows layered and tinted with the brand/ink color at low opacity, never a flat `shadow-md`.
- **Texture/gradients:** optional and subtle. Use only when they serve the brand; never as a default background wash.
- **Images:** add overlays or color treatment only when text sits on top of the image and needs contrast.
- **Avoid AI-template tropes:** purple-blue gradients, emoji as icons, glassmorphism everywhere, colored left-border cards, identical three-card rows with icons, fake stats or testimonials.

## 7. Quality bar (both modes)
- **Semantic HTML:** `header`, `nav`, `main`, `section`, `footer`; one `h1`; headings in order.
- **Interactive:** real `<a href>` and `<button>`. Every clickable element has hover, `focus-visible` and active states. Touch targets at least 44x44px.
- **Accessibility:** text contrast at least 4.5:1 (3:1 for large text), `alt` on every meaningful image (`alt=""` for decoration), `aria-label` on icon-only buttons, visible focus ring.
- **Motion:** animate only `transform` and `opacity`. Never `transition-all`. Use a spring-like ease (e.g. `cubic-bezier(0.22, 1, 0.36, 1)`), 150 to 400ms. Respect `prefers-reduced-motion: reduce`.
- **Performance:** `loading="lazy"` on below-the-fold images, explicit `width`/`height` to avoid layout shift, at most 2 font families with `display=swap`.
- **Contact links:** phone as `tel:`, email as `mailto:`, address linked to maps.
- Console must have no errors.

## 8. Hard rules
- Never screenshot `file:///`.
- Never stop after a single screenshot pass.
- Never use `transition-all`.
- Never use default Tailwind blue/indigo as the primary color.
- Never invent facts, prices, reviews, phone numbers or claims. Use `[PLACEHOLDER]` and list them at the end.
- In Match mode, never add or "improve".

## 9. When done
Report in a few lines: mode used, files changed, viewports checked, remaining differences or placeholders to fill.
