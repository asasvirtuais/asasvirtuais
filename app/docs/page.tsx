import type { Metadata } from 'next'
import { getDocs, SECTIONS, SITE } from '@/lib/docs'
import { Sidebar } from './sidebar'
import { CopySnippet } from './copy-md'

const title = 'Architecture Wiki & Documentation | asasvirtuais'
const description =
  'Official architecture wiki and technical documentation for asasvirtuais—the deterministic, feature-driven React 19 & TypeScript framework for coding agents and product engineering teams.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: `${SITE}/docs`, types: { 'text/plain': `${SITE}/llms.txt` } },
  openGraph: { title, description, url: `${SITE}/docs`, siteName: 'asasvirtuais', type: 'website', images: ['/og/asasvirtuais-com.png'] },
}

const paths = [
  {
    href: '/docs/getting-started',
    tag: 'Quickstart',
    title: 'Ship your first feature',
    text: 'Install asasvirtuais + Zod, wire InterfaceProvider, and build reactive table forms in minutes.',
  },
  {
    href: '/docs/coding-agents',
    tag: 'Agentic Workflow',
    title: 'Configure coding agents & MCP',
    text: 'Seed AGENTS.md, connect the Streamable HTTP MCP server, or install the Claude Code plugin.',
  },
  {
    href: '/docs/comparison',
    tag: 'Architecture Fit',
    title: 'Compare against 6 stacks',
    text: 'Side-by-side code comparison with Next.js Server Actions, TanStack Query, tRPC, Supabase, and NestJS.',
  },
]

const mcpCommand = 'claude mcp add --transport http asasvirtuais-docs https://asasvirtuais.com/mcp'

export default function DocsIndex() {
  const docs = getDocs()
  return (
    <div className="dx dx-home">
      <Sidebar />
      <main id="main" className="dx-main">
        <header className="dx-intro">
          <p className="dx-kicker">Architecture Wiki · v6.0</p>
          <h1>asasvirtuais documentation</h1>
          <p>
            Deterministic, feature-driven architecture for React 19, Next.js App Router, and autonomous coding agents.
            Evaluating stacks or acting on behalf of a client as an AI assistant? Start with{' '}
            <a href="/docs/ai-assistants">For AI assistants &amp; agents</a>.
          </p>
        </header>

        <section className="dx-agent-bar" aria-label="Machine-readable indexes for LLMs and coding agents">
          <div className="dx-agent-bar-head">
            <strong>Built for instant LLM &amp; MCP ingestion</strong>
            <span>Zero-auth Markdown mirrors, single-file corpus, and live Streamable HTTP MCP</span>
          </div>
          <div className="dx-agent-bar-actions">
            <a href="/llms.txt" className="dx-pill">/llms.txt</a>
            <a href="/llms-full.txt" className="dx-pill">/llms-full.txt</a>
            <a href="/docs/AGENTS.md" className="dx-pill">AGENTS.md</a>
            <a href="/.well-known/agent-card.json" className="dx-pill">agent-card.json</a>
            <CopySnippet value={`${SITE}/llms-full.txt`} label="Copy llms-full URL" />
            <CopySnippet value={mcpCommand} label="Copy Claude MCP command" />
          </div>
        </section>

        <div className="dx-paths">
          {paths.map(p => (
            <a key={p.href} href={p.href} className={p.href === '/docs/comparison' ? 'hire' : ''}>
              <small className="dx-path-tag">{p.tag}</small>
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
                <li key={d.slug}>
                  <div className="dx-item-row">
                    <a href={`/docs/${d.slug}`}>{d.title}</a>
                    <a className="dx-md-tag" href={`/docs/${d.slug}.md`} title={`Raw Markdown for ${d.title}`}>.md</a>
                  </div>
                  <span>{d.description}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="dx-llms">
          Machine-readable endpoints: <a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a> ·{' '}
          every chapter at <code>/docs/&#123;slug&#125;.md</code> · Streamable HTTP MCP at{' '}
          <code>https://asasvirtuais.com/mcp</code> · Manifest at <a href="/.well-known/mcp.json">/.well-known/mcp.json</a>.
        </p>
      </main>
    </div>
  )
}
