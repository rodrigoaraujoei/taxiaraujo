import type { MetadataRoute } from 'next'

import { site } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/api/fotos/file/'],
      // The admin panel and the rest of the API are not for search engines.
      disallow: ['/admin', '/api/'],
    },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
