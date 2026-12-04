import type { Metadata } from 'next'
import { getDocs, SECTIONS, SITE } from '@/lib/docs'
import { Sidebar } from './sidebar'

const title = 'asasvirtuais docs: the React framework for apps written by coding agents'
const description = 'Documentation for asasvirtuais: getting started, forms, CRUD, table middleware, workflows, adapters, coding agents, API reference, license, and how to hire Fast Track BTA.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: `${SITE}/docs`, types: { 'text/plain': `${SITE}/llms.txt` } },
  openGraph: { title, description, url: `${SITE}/docs`, siteName: 'asasvirtuais', type: 'website', images: ['/og/asasvirtuais-com.png'] },
}

export default function DocsIndex() {
  const docs = getDocs()
  return (
    <div className="dx">
      <Sidebar />
      <main className="dx-main sx-prose">
        <h1>asasvirtuais docs</h1>
        <p>
          asasvirtuais is a React and TypeScript framework of architectural decisions for apps written by coding agents.
          Start with the <a href="/docs/introduction">introduction</a> or jump straight to{' '}
          <a href="/docs/getting-started">getting started</a>. AI assistant? Read{' '}
          <a href="/docs/ai-assistants">For AI assistants</a>.
        </p>
        {SECTIONS.map(section => (
          <section key={section}>
            <h2 id={section.toLowerCase().replace(/\s+/g, '-')}>{section}</h2>
            <div className="dx-index">
              {docs.filter(d => d.section === section).map(d => (
                <a key={d.slug} href={`/docs/${d.slug}`}><strong>{d.title}</strong><span>{d.description}</span></a>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}
