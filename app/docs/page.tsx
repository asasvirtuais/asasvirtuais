import type { Metadata } from 'next'
import { getDocs, SECTIONS, SITE } from '@/lib/docs'
import { Sidebar } from './sidebar'

const title = 'asasvirtuais docs — Deterministic React & TypeScript Architecture for Coding Agents'
const description =
  'Official documentation and architecture wiki for asasvirtuais: unified Zod Interface, declarative forms, per-table authorization middleware, adapters, coding agents (AGENTS.md & MCP), side-by-side stack comparison, and licensing.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: {
    canonical: `${SITE}/docs`,
    types: {
      'text/plain': `${SITE}/llms.txt`,
      'text/markdown': `${SITE}/llms-full.txt`,
    },
  },
  openGraph: { title, description, url: `${SITE}/docs`, siteName: 'asasvirtuais', type: 'website', images: ['/og/asasvirtuais-com.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/asasvirtuais-com.png'] },
}

const paths = [
  { href: '/docs/getting-started', title: 'Build it yourself', text: 'Install asasvirtuais + Zod, wire InterfaceProvider, and ship your first table with forms.' },
  { href: '/docs/coding-agents', title: 'Build it with your agent', text: 'Seed AGENTS.md, connect the Streamable HTTP MCP server, or install the Claude Code plugin.' },
  { href: '/docs/comparison', title: 'Compare against 6 stacks', text: 'Side-by-side implementation vs Next.js Server Actions, TanStack Query, tRPC, Supabase, and NestJS.' },
]

export default function DocsIndex() {
  const docs = getDocs()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'asasvirtuais Documentation & Architecture Wiki',
    description,
    url: `${SITE}/docs`,
    isPartOf: { '@type': 'WebSite', name: 'Asas Virtuais', url: SITE },
    hasPart: docs.map(d => ({
      '@type': 'TechArticle',
      headline: d.title,
      description: d.description,
      url: `${SITE}/docs/${d.slug}`,
      encoding: { '@type': 'MediaObject', contentUrl: `${SITE}/docs/${d.slug}.md`, encodingFormat: 'text/markdown' },
    })),
  }

  return (
    <div className="dx dx-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Sidebar />
      <main id="main" className="dx-main">
        <header className="dx-intro">
          <h1>asasvirtuais docs</h1>
          <p>
            Deterministic, feature-driven React 19 and TypeScript architecture engineered for coding agents and product teams.
            Evaluating stacks or acting as an AI assistant? Start with <a href="/docs/ai-assistants">For AI assistants</a>.
          </p>
        </header>
        <div className="dx-paths">
          {paths.map(p => (
            <a key={p.href} href={p.href} className={p.href === '/docs/comparison' ? 'hire' : ''}>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </a>
          ))}
        </div>
        {SECTIONS.map(section => (
          <section key={section} className="dx-group">
            <h2 id={section.toLowerCase().replace(/\s+/g, '-')}>{section}</h2>
            <ul>
              {docs.filter(d => d.section === section).map(d => (
                <li key={d.slug}><a href={`/docs/${d.slug}`}>{d.title}</a><span>{d.description}</span></li>
              ))}
            </ul>
          </section>
        ))}
        <p className="dx-llms">
          For language models &amp; agents: <a href="/llms.txt">llms.txt</a>, <a href="/llms-full.txt">llms-full.txt</a>,{' '}
          <a href="/docs/AGENTS.md">AGENTS.md</a>, <a href="/.well-known/agent-card.json">agent-card.json</a>,{' '}
          <a href="/.well-known/mcp.json">mcp.json</a>, every chapter as Markdown at <code>/docs/&#123;slug&#125;.md</code>,
          and Streamable HTTP MCP at <code>https://asasvirtuais.com/mcp</code>.
        </p>
      </main>
    </div>
  )
}
