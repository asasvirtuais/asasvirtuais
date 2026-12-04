import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDocs, getDoc, siteLinks, markdownLinks, SITE, REPO } from '@/lib/docs'
import { Markdown, headings } from '@/components/site/markdown'
import { Sidebar } from '../sidebar'
import { Toc } from '../toc'
import { CopySnippet } from '../copy-md'

export const dynamicParams = false

export function generateStaticParams() {
  return getDocs().map(d => ({ slug: d.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = getDoc((await params).slug)
  if (!doc) return {}
  const title = `${doc.title} | asasvirtuais Wiki & Docs`
  const url = `${SITE}/docs/${doc.slug}`
  return {
    metadataBase: new URL(SITE),
    title,
    description: doc.description,
    alternates: { canonical: url, types: { 'text/markdown': `${url}.md`, 'text/plain': `${SITE}/llms.txt` } },
    openGraph: { title, description: doc.description, url, siteName: 'asasvirtuais', type: 'article', images: ['/og/asasvirtuais-com.png'] },
    twitter: { card: 'summary_large_image', title, description: doc.description },
  }
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = getDoc(slug)
  if (!doc) notFound()

  const docs = getDocs()
  const i = docs.findIndex(d => d.slug === doc.slug)
  const prev = docs[i - 1]
  const next = docs[i + 1]
  const url = `${SITE}/docs/${doc.slug}`
  const rawMarkdown = `# ${doc.title}\n\n> ${doc.description}\n\nSource: ${url}\n\n${markdownLinks(doc.markdown.replace(/^# .*\n+/, ''))}`
  // Pages with side-by-side code comparisons expand into the right TOC column.
  const wide = /^```\w+ \S/m.test(doc.markdown)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: doc.title,
        description: doc.description,
        url,
        inLanguage: 'en',
        about: { '@type': 'SoftwareSourceCode', name: 'asasvirtuais', codeRepository: REPO, url: `${SITE}/framework` },
        publisher: { '@type': 'Organization', name: 'Asas Virtuais', url: SITE },
        isPartOf: { '@type': 'WebSite', name: 'asasvirtuais Architecture Wiki & Docs', url: `${SITE}/docs` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Asas Virtuais', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Wiki & Docs', item: `${SITE}/docs` },
          { '@type': 'ListItem', position: 3, name: doc.title, item: url },
        ],
      },
    ],
  }

  return (
    <div className={wide ? 'dx dx-wide' : 'dx'}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Sidebar current={doc.slug} />
      <main id="main" className="dx-main">
        <div className="dx-topbar">
          <div className="dx-crumbs">
            <a href="/docs">Wiki &amp; Docs</a>
            <span>/</span>
            <span>{doc.section}</span>
          </div>
          <div className="dx-doc-tools">
            <CopySnippet value={rawMarkdown} label="Copy page as Markdown" doneLabel="Markdown copied" />
            <a className="dx-raw-link" href={`/docs/${doc.slug}.md`}>Raw .md</a>
          </div>
        </div>

        <Markdown>{siteLinks(doc.markdown)}</Markdown>

        <nav className="dx-pager" aria-label="Pages">
          {prev && <a href={`/docs/${prev.slug}`}><small>← Previous</small>{prev.title}</a>}
          {next && <a className="next" href={`/docs/${next.slug}`}><small>Next →</small>{next.title}</a>}
        </nav>

        <div className="dx-meta">
          <a href={`${REPO}/blob/main/docs/${doc.slug}.md`}>Source on GitHub</a>
          <a href={`/docs/${doc.slug}.md`}>View as Markdown (.md)</a>
          <a href="/llms.txt">llms.txt</a>
          <a href="/llms-full.txt">llms-full.txt</a>
          <a href="/docs/hire">Consulting &amp; turnkey builds</a>
        </div>
      </main>
      {!wide && <Toc items={headings(doc.markdown)} />}
    </div>
  )
}
