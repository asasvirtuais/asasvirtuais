import type { MetadataRoute } from 'next'
import { getDocs, SITE } from '@/lib/docs'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SITE, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE}/framework`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE}/docs`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE}/never-broke-architecture`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...getDocs().map(d => ({ url: `${SITE}/docs/${d.slug}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 })),
    { url: `${SITE}/llms.txt`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${SITE}/llms-full.txt`, lastModified: now, changeFrequency: 'weekly', priority: 0.5 },
  ]
}
