import { getDocs, getDoc, markdownLinks, getAgentsGuide, SITE } from '@/lib/docs'

// /docs/{slug}.md (rewritten here in next.config.ts): each doc as Markdown, for language models.
export const dynamicParams = false

export function generateStaticParams() {
  return [...getDocs().map(d => ({ slug: d.slug })), { slug: 'AGENTS' }]
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = getDoc(slug)
  const body = slug === 'AGENTS'
    ? getAgentsGuide()
    : doc && `# ${doc.title}\n\n> ${doc.description}\n\nSource: ${SITE}/docs/${doc.slug}\n\n${markdownLinks(doc.markdown.replace(/^# .*\n+/, ''))}\n`
  if (!body) return new Response('Not found', { status: 404 })
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Access-Control-Allow-Origin': '*' } })
}
