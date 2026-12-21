# Táxi Araújo · brand_assets

Identidade visual, Proposta 1 · caminho A (símbolo ↻ com raio + "TÁXI ARAÚJO").
Todos os SVG têm o texto convertido em contornos: não dependem de fontes instaladas.

## Estrutura
```
brand_assets/
├── logos/
│   ├── svg/   logo-horizontal-*, logo-vertical-*, simbolo-*   (usar no site)
│   ├── png/   as mesmas versões em PNG transparente (redes, documentos)
│   └── elementos/  peças soltas: simbolo, nome, assinatura, logo completo com assinatura (ver o README da pasta)
├── favicon/   favicon.svg (adapta-se ao modo escuro), favicon-16/32, apple-touch-icon, icon-192/512
├── social/    og-image.png (1200x630, partilhas), avatar-1080.png (perfil Instagram/Facebook)
├── fonts/     Outfit e Inter em woff2 (licença OFL incluída)
├── brand.css  cores, fontes (@font-face) e tokens
├── textos.md  assinatura, textos do hero e "Sobre nós" em PT/EN/FR/IT
└── site.webmanifest
```

## Que versão usar
| Fundo | Ficheiro |
|---|---|
| Branco ou claro | `*-fundo-claro.svg` (anel azul, raio e ARAÚJO em preto) |
| Foto escura / preto | `*-fundo-escuro.svg` (anel azul, raio e ARAÚJO em branco) |
| Azul da marca | `*-fundo-azul.svg` (anel branco, ARAÚJO em preto) |
| 1 cor (vinil, carimbo, bordado) | `*-mono-preto.svg` / `*-mono-branco.svg` |

- **Cabeçalho do site:** `logo-horizontal-fundo-escuro.svg` (o hero tem foto escura), 40 a 48 px de altura.
- **Hero centrado / ecrã de carregamento:** `logo-vertical-*`.
- **Espaço pequeno (menos de 120 px de largura):** só o `simbolo-*`.

## Regras
- **Margem de segurança:** à volta do logótipo, deixar livre pelo menos a largura do raio (≈ 1/4 da altura do símbolo).
- **Tamanho mínimo:** horizontal 120 px de largura no ecrã / 30 mm impresso; símbolo 16 px / 8 mm.
- **Não fazer:** mudar cores fora das versões acima, esticar, rodar, pôr sombra ou contorno, pôr o logo a cores sobre foto clara sem contraste, reescrever "ARAÚJO" noutra fonte.
- **Alt text:** `alt="Táxi Araújo"` (igual nas 4 línguas). Se o logo é link para a página inicial: `alt="Táxi Araújo, página inicial"` (traduzir).

## Colar no `<head>` (ajustar caminhos)
```html
<link rel="icon" href="/brand_assets/favicon/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/brand_assets/favicon/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/brand_assets/favicon/apple-touch-icon.png">
<link rel="manifest" href="/brand_assets/site.webmanifest">
<meta name="theme-color" content="#342E2C">
<meta property="og:image" content="https://www.taxiaraujo.com/brand_assets/social/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<link rel="preload" href="/brand_assets/fonts/outfit/outfit-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/brand_assets/brand.css">
```

## Logo no cabeçalho
```html
<a href="/" class="logo">
  <img src="/brand_assets/logos/svg/logo-horizontal-fundo-escuro.svg"
       alt="Táxi Araújo, página inicial" width="160" height="44">
</a>
```
(`width`/`height` evitam saltos no carregamento; ajustar mantendo a proporção do SVG.)

## Tailwind v4 (opcional)
```html
<style type="text/tailwindcss">
  @theme {
    --color-brand: #2EA3C9;
    --color-brand-deep: #1B7A99;
    --color-ink: #342E2C;
    --color-mist: #F4F8FA;
    --font-display: "Outfit", system-ui, sans-serif;
    --font-sans: "Inter", system-ui, sans-serif;
  }
</style>
```
