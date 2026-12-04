import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDocs, getDoc, siteLinks, SITE, REPO } from '@/lib/docs'
import { Markdown, headings } from '@/components/site/markdown'
import { Sidebar } from '../sidebar'
import { Toc } from '../toc'

export const dynamicParams = false

export function generateStaticParams() {
  return getDocs().map(d => ({ slug: d.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = getDoc((await params).slug)
  if (!doc) return {}
  const title = `${doc.title} | asasvirtuais docs`
  const url = `${SITE}/docs/${doc.slug}`
  return {
    metadataBase: new URL(SITE),
    title,
    description: doc.description,
    alternates: {
      canonical: url,
      types: {
        'text/markdown': `${url}.md`,
        'text/plain': `${SITE}/llms.txt`,
      },
    },
    openGraph: { title, description: doc.description, url, siteName: 'asasvirtuais', type: 'article', images: ['/og/asasvirtuais-com.png'] },
    twitter: { card: 'summary_large_image', title, description: doc.description },
  }
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = getDoc(slug)
  if (!doc) notFound()

  const docs = getDocs()
  const i = docs.findIndex(d => d.slug === slug)
  const prev = docs[i - 1]
  const next = docs[i + 1]
  const url = `${SITE}/docs/${slug}`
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
        about: { '@type': 'SoftwareSourceCode', name: 'asasvirtuais', codeRepository: REPO },
        publisher: { '@type': 'Organization', name: 'Asas Virtuais', url: SITE },
        isPartOf: { '@type': 'WebSite', name: 'asasvirtuais docs', url: `${SITE}/docs` },
        encoding: { '@type': 'MediaObject', contentUrl: `${url}.md`, encodingFormat: 'text/markdown' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Docs', item: `${SITE}/docs` },
          { '@type': 'ListItem', position: 2, name: doc.section },
          { '@type': 'ListItem', position: 3, name: doc.title, item: url },
        ],
      },
    ],
  }

  return (
    <div className={wide ? 'dx dx-wide' : 'dx'}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Sidebar current={slug} />
      <main id="main" className="dx-main">
        <div className="dx-crumbs"><a href="/docs">Docs</a><span>/</span><span>{doc.section}</span></div>
        <Markdown>{siteLinks(doc.markdown)}</Markdown>

        <nav className="dx-pager" aria-label="Pages">
          {prev && <a href={`/docs/${prev.slug}`}><small>← Previous</small>{prev.title}</a>}
          {next && <a className="next" href={`/docs/${next.slug}`}><small>Next →</small>{next.title}</a>}
        </nav>

        <div className="dx-meta">
          <a href={`${REPO}/blob/main/docs/${slug}.md`}>Edit on GitHub</a>
          <a href={`/docs/${slug}.md`}>View as Markdown (.md)</a>
          <a href="/llms-full.txt">Complete LLM Corpus</a>
          <a href="/docs/support">Sponsor the ecosystem</a>
        </div>
      </main>
      {!wide && <Toc items={headings(doc.markdown)} />}
    </div>
  )
}
