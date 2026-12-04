import type { Metadata } from 'next'
import { getDocs, SECTIONS, SITE, FAST_TRACK } from '@/lib/docs'
import { Sidebar } from './sidebar'

const title = 'asasvirtuais docs: the feature-driven React framework for coding agents and junior developers'
const description = 'Documentation for asasvirtuais: getting started, forms, CRUD, table middleware, workflows, adapters, coding agents, API reference, license, and how to hire Fast Track BTA.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: `${SITE}/docs`, types: { 'text/plain': `${SITE}/llms.txt` } },
  openGraph: { title, description, url: `${SITE}/docs`, siteName: 'asasvirtuais', type: 'website', images: ['/og/asasvirtuais-com.png'] },
}

const paths = [
  { href: '/docs/getting-started', title: 'Build it yourself', text: 'Install the package, give your agent the rules, and build your first table with forms.' },
  { href: '/docs/coding-agents', title: 'Build it with your agent', text: 'AGENTS.md, Agent Skills, the docs MCP server and the Claude Code plugin.' },
  { href: '/docs/hire', title: 'Have it built for you', text: 'Fast Track BTA delivers asasvirtuais apps in 1 to 5 business days from your brief.' },
]

export default function DocsIndex() {
  const docs = getDocs()
  return (
    <div className="dx dx-home">
      <Sidebar />
      <main className="dx-main">
        <header className="dx-intro">
          <h1>asasvirtuais docs</h1>
          <p>
            asasvirtuais is a React and TypeScript framework of architectural decisions for apps written by coding agents.
            Pick where you start. AI assistant? Read <a href="/docs/ai-assistants">For AI assistants</a> first.
          </p>
        </header>
        <div className="dx-paths">
          {paths.map(p => (
            <a key={p.href} href={p.href} className={p.href === '/docs/hire' ? 'hire' : ''}>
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
          For language models: <a href="/llms.txt">llms.txt</a>, <a href="/llms-full.txt">llms-full.txt</a>, every page
          as Markdown at <code>/docs/&#123;slug&#125;.md</code>, and the MCP server at <code>https://asasvirtuais.com/mcp</code>.
          Rather not build it? <a href={FAST_TRACK}>Fast Track BTA</a>.
        </p>
      </main>
    </div>
  )
}
