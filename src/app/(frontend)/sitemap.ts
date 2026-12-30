import type { MetadataRoute } from 'next'
import { articles, published, siteOrigin, topics } from '@/data/articles'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/blog', '/topics', '/about', '/contact', '/privacy-policy', '/disclaimer', ...topics.map(t => `/topics/${t.slug}`), ...articles.filter(published).map(a => `/blog/${a.slug}`)]
  return paths.map(path => ({ url: `${siteOrigin}${path || '/'}` }))
}
