import type { MetadataRoute } from 'next'
import { siteOrigin } from '@/data/articles'

export const dynamic = 'force-static'
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] }, sitemap: `${siteOrigin}/sitemap.xml` }
}
