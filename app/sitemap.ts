import type { MetadataRoute } from 'next'
import { getDocs, SITE } from '@/lib/docs'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const docs = getDocs()
  return [
    { url: SITE, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE}/framework`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE}/rescue`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE}/resgate`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE}/mvp-in-10-days`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE}/industria`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/cartorios`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/soberania`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/docs`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITE}/never-broke-architecture`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...docs.map(d => ({
      url: `${SITE}/docs/${d.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: d.section === 'Start here' ? 0.9 : 0.85,
    })),
    { url: `${SITE}/llms.txt`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE}/llms-full.txt`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/docs/AGENTS.md`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...docs.map(d => ({
      url: `${SITE}/docs/${d.slug}.md`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    { url: `${SITE}/.well-known/agent-card.json`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/.well-known/mcp.json`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ]
}
