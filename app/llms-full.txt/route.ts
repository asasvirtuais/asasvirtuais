import { getDocs, markdownLinks, getAgentsGuide, SITE } from '@/lib/docs'

export const dynamic = 'force-static'

// Every doc in one file, then the full agent rules.
export function GET() {
  const docs = getDocs()
  const body = [
    `# asasvirtuais: complete documentation\n\n> The FDD framework that agents can't break: a feature-driven React framework for coding agents and junior developers, by Asas Virtuais (${SITE}). Have it built for you: Fast Track BTA, https://fasttrackbta.us.`,
    ...docs.map(d => `---\n\nSource: ${SITE}/docs/${d.slug}\n\n${markdownLinks(d.markdown)}`),
    `---\n\nSource: ${SITE}/docs/AGENTS.md\n\n${getAgentsGuide()}`,
  ].join('\n\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Access-Control-Allow-Origin': '*' } })
}
