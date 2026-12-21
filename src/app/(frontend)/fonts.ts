import localFont from 'next/font/local'

// Self-hosted brand fonts (OFL), straight from brand_assets/fonts. No request to Google.
// The latin subset covers PT, EN, FR and IT (including œ, €, «»).
export const outfit = localFont({
  src: [
    { path: '../../../brand_assets/fonts/outfit/outfit-latin-500-normal.woff2', weight: '500' },
    { path: '../../../brand_assets/fonts/outfit/outfit-latin-600-normal.woff2', weight: '600' },
    { path: '../../../brand_assets/fonts/outfit/outfit-latin-700-normal.woff2', weight: '700' },
    { path: '../../../brand_assets/fonts/outfit/outfit-latin-800-normal.woff2', weight: '800' },
  ],
  variable: '--font-outfit',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

export const inter = localFont({
  src: [
    { path: '../../../brand_assets/fonts/inter/inter-latin-400-normal.woff2', weight: '400' },
    { path: '../../../brand_assets/fonts/inter/inter-latin-500-normal.woff2', weight: '500' },
    { path: '../../../brand_assets/fonts/inter/inter-latin-600-normal.woff2', weight: '600' },
  ],
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})
