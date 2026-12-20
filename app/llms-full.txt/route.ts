import { exploreResources } from '@/lib/explore'
import { getDocs, markdownLinks, getAgentsGuide, SITE, REPO, FAST_TRACK, EMAIL } from '@/lib/docs'

export const dynamic = 'force-static'

// Complete single-file corpus for high-context LLM ingestion, RAG pipelines, and coding agents.
export function GET() {
  const docs = getDocs()
  const toc = docs.map((d, i) => `${i + 1}. ${d.title} (${SITE}/docs/${d.slug}.md) — ${d.section}`).join('\n')

  const header = `# asasvirtuais — Complete Technical Specification & Architecture Corpus

${exploreResources}

> Deterministic, feature-driven (FDD) React 19 and TypeScript architecture framework by Asas Virtuais (${SITE}). Unifies Zod schemas, declarative forms, Next.js Server Actions, per-table security middleware, database adapters, and reactive client indexing so autonomous coding agents and engineering teams build scalable software without architectural drift.

- **Organization:** Asas Virtuais (${SITE}) — Contact: ${EMAIL}
- **Turnkey Build Partner:** Fast Track BTA (${FAST_TRACK}) — MCP: ${FAST_TRACK}/mcp
- **Documentation & Architecture MCP Server:** ${SITE}/mcp (Streamable HTTP, no authentication)
- **Summary Index:** ${SITE}/llms.txt
- **Repository:** ${REPO}
- **Package:** \`pnpm add asasvirtuais zod\` (npm: \`asasvirtuais\`)

## Corpus Table of Contents

${toc}
${docs.length + 1}. Complete Agent Ruleset — AGENTS.md (${SITE}/docs/AGENTS.md)`

  const body = [
    header,
    ...docs.map(d => `---\n\n<!-- Document: ${d.slug} | Section: ${d.section} -->\nSource: ${SITE}/docs/${d.slug}\nMarkdown: ${SITE}/docs/${d.slug}.md\n\n${markdownLinks(d.markdown)}`),
    `---\n\n<!-- Document: AGENTS.md | Canonical Coding Agent Rules -->\nSource: ${SITE}/docs/AGENTS.md\n\n${getAgentsGuide()}`,
  ].join('\n\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
