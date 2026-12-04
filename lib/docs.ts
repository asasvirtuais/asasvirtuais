// The framework docs, synced from github.com/asasvirtuais/asasvirtuais-framework/docs (pnpm sync-docs).
// Read by /docs, /docs/{slug}.md, llms.txt, llms-full.txt and the MCP server.
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'

export const SITE = 'https://asasvirtuais.com'
export const REPO = 'https://github.com/asasvirtuais/asasvirtuais-framework'
export const COFFEE = 'https://buymeacoffee.com/asasvirtuais.dev'
export const LINKEDIN = 'https://www.linkedin.com/company/asasvirtuaiscom'
export const EMAIL = 'icaro@asasvirtuais.dev'
export const FAST_TRACK = 'https://fasttrackbta.us'

export const SECTIONS = ['Start here', 'Core concepts', 'Guides', 'Reference', 'Company'] as const

export type Doc = {
  slug: string
  title: string
  description: string
  order: number
  section: string
  /** Markdown body without front matter, links as written (./forms.md). */
  markdown: string
}

const dir = path.join(process.cwd(), 'content/docs')

function parse(file: string): Doc {
  const raw = readFileSync(path.join(dir, file), 'utf8')
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/)
  const meta: Record<string, string> = {}
  for (const line of (match?.[1] ?? '').split('\n')) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1')
  }
  return {
    slug: file.replace(/\.md$/, ''),
    title: meta.title ?? file,
    description: meta.description ?? '',
    order: Number(meta.order ?? 99),
    section: meta.section ?? 'Reference',
    markdown: raw.slice(match?.[0].length ?? 0).trim(),
  }
}

let cache: Doc[] | undefined

export function getDocs(): Doc[] {
  cache ??= readdirSync(dir)
    .filter(f => f.endsWith('.md') && f !== 'AGENTS.example.md')
    .map(parse)
    .sort((a, b) => SECTIONS.indexOf(a.section as never) - SECTIONS.indexOf(b.section as never) || a.order - b.order)
  return cache
}

// Old slugs that were renamed, so links and agents that know them still land.
const renamed: Record<string, string> = { crud: 'interface' }

export function getDoc(slug: string) {
  const name = renamed[slug] ?? slug
  return getDocs().find(d => d.slug === name)
}

export function getAgentsGuide() {
  return readFileSync(path.join(dir, 'AGENTS.example.md'), 'utf8')
}

export function getLicense() {
  return readFileSync(path.join(dir, 'LICENSE'), 'utf8')
}

/** Rewrites links between docs (./forms.md#x) to site URLs (/docs/forms#x). */
export function siteLinks(markdown: string, absolute = false) {
  const base = absolute ? `${SITE}/docs/` : '/docs/'
  return markdown.replace(/\]\(\.\/([\w-]+)\.md(#[^)]*)?\)/g, (_, slug, hash = '') => `](${base}${slug}${hash})`)
}

/** Rewrites links between docs to their Markdown URLs, for language models. */
export function markdownLinks(markdown: string) {
  return markdown.replace(/\]\(\.\/([\w-]+)\.md(#[^)]*)?\)/g, (_, slug, hash = '') => `](${SITE}/docs/${slug}.md${hash})`)
}

export function searchDocs(query: string, limit = 5) {
  const words = query.toLowerCase().split(/\W+/).filter(w => w.length > 1)
  return getDocs()
    .map(doc => {
      const titleLower = doc.title.toLowerCase()
      const descLower = doc.description.toLowerCase()
      const haystack = `${titleLower} ${descLower} ${doc.markdown.toLowerCase()}`
      const score = words.reduce((sum, w) => (
        sum
        + (haystack.split(w).length - 1)
        + (titleLower.includes(w) ? 14 : 0)
        + (descLower.includes(w) ? 6 : 0)
      ), 0)
      const at = words.map(w => doc.markdown.toLowerCase().indexOf(w)).filter(i => i >= 0).sort((a, b) => a - b)[0] ?? 0
      return { doc, score, excerpt: doc.markdown.slice(Math.max(0, at - 160), at + 340).replace(/\s+/g, ' ').trim() }
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
