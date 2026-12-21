import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Táxi Araújo',
    short_name: 'Táxi Araújo',
    start_url: '/',
    display: 'standalone',
    theme_color: '#342E2C',
    background_color: '#342E2C',
    icons: [
      { src: '/brand/favicon/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/favicon/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
