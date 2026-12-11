import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Metadata } from 'next'
import '@/components/site/site.css'
import '../docs/docs.css'
import './case-study.css'
import { fontClasses } from '@/lib/fonts'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import { Markdown, headings } from '@/components/site/markdown'
import { Toc } from '../docs/toc'
import { SITE, REPO, FAST_TRACK } from '@/lib/docs'

const name = 'Never Broke Architecture'
const title = `${name} | asasvirtuais`
const description =
  'Guild RPG, a live multi-tenant AI SaaS, was built on asasvirtuais across 240 commits, 50 schema changes, 48 authorization changes and 5 full-app refactors. The architecture never broke.'
const url = `${SITE}/never-broke-architecture`
const APP = 'https://guildrpg.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title: name, description, url, siteName: 'asasvirtuais', images: [{ url: '/og/never-broke-architecture.png', width: 1200, height: 630, alt: 'Never Broke Architecture: Guild RPG, a multi-tenant app built with AI in 10 days on asasvirtuais' }], type: 'article' },
  twitter: { card: 'summary_large_image', title: name, description, images: ['/og/never-broke-architecture.png'] },
}

const stats = [
  ['5', 'full-app refactors', 'each done in a day or less, while features kept shipping'],
  ['50', 'schema changes', 'the data model kept changing, and the screens kept up'],
  ['48', 'authorization changes', 'each rule found and changed in the one place it lives'],
  ['19', 'tables', 'an internal economy, group activities and a game engine'],
  ['240', 'commits', 'the last feature built the same way as the first'],
  ['0', 'times it broke', 'no rewrite, no second way of doing things'],
] as const

export default async function NeverBrokeArchitecturePage() {
  const markdown = await readFile(path.join(process.cwd(), 'content/guild-rpg-case-study.md'), 'utf8')
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: name,
    description,
    url,
    image: `${SITE}/og/never-broke-architecture.png`,
    inLanguage: 'en',
    author: { '@type': 'Organization', name: 'Asas Virtuais', url: SITE },
    publisher: { '@type': 'Organization', name: 'Asas Virtuais', url: SITE },
    about: [
      { '@type': 'SoftwareSourceCode', name: 'asasvirtuais', codeRepository: REPO, url: `${SITE}/framework` },
      { '@type': 'SoftwareApplication', name: 'Guild RPG', url: APP, applicationCategory: 'GameApplication' },
    ],
  }

  return (
    <div className={`sx ${fontClasses}`} lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main">
        <section className="nb-hero" aria-labelledby="nb-title">
          <div>
            <p className="nb-kicker">Case study · asasvirtuais</p>
            <h1 id="nb-title">{name}.</h1>
            <p className="nb-lead">
              Guild RPG is a live, multi-tenant AI SaaS built with AI on the asasvirtuais framework, complete in 10 days. In 240
              commits it went through 50 schema changes, 48 authorization changes and 5 full-app refactors. Every
              feature was still built the same way as the first one.
            </p>
            <div className="nb-ctas">
              <a className="sx-btn" href="/framework">See the framework</a>
              <a className="sx-btn alt" href={APP} target="_blank" rel="noreferrer">Open Guild RPG ↗</a>
            </div>
          </div>
          <figure className="nb-shot">
            <img src="/software/guild-rpg.png" alt="Guild RPG on a phone: a mission encounter with an AI illustration and the players' turns" width={880} height={1560} />
            <figcaption>Guild RPG, in production at guildrpg.vercel.app</figcaption>
          </figure>
        </section>

        <section className="nb-stats" aria-label="Results">
          <dl>
            {stats.map(([n, label, note]) => (
              <div key={label} className={n === '0' ? 'zero' : undefined}>
                <dt>{label}</dt>
                <dd><strong>{n}</strong><span>{note}</span></dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="nb-body">
          <Toc items={headings(markdown)} />
          <article className="nb-article">
            <Markdown>{markdown}</Markdown>
          </article>
        </div>

        <section className="nb-framework" aria-labelledby="nb-fw-title">
          <div>
            <p className="nb-kicker">The framework behind it</p>
            <h2 id="nb-fw-title">Built on asasvirtuais.</h2>
          </div>
          <div>
            <p>
              asasvirtuais is a feature-driven framework of architectural decisions. How the app is put together was settled
              before the first feature, so the AI building Guild RPG only had to reason about the product itself, inside
              rails that were already laid. That is why a full redesign of the economy, halfway through, was a change of
              rules and not a rewrite.
            </p>
            <div className="nb-links">
              <a href="/framework">Framework overview</a>
              <a href="/docs/getting-started">Getting started</a>
              <a href="/docs/comparison">Comparison</a>
              <a href={REPO} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </section>

        <section className="nb-company" aria-label="Asas Virtuais">
          <p>
            <b>Asas Virtuais</b> makes and maintains asasvirtuais and helps teams adopt it.{' '}
            <a href="/">Visit Asas Virtuais</a> · <a href="/docs/hire">Consulting</a>
          </p>
          <p>Need an app built on it? Our partner <a href={FAST_TRACK}>Fast Track BTA</a> builds them.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
