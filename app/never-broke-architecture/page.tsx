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
const ORIGINAL_ARTICLE = 'https://github.com/asasvirtuais/asasvirtuais/blob/ff6148eb6c4ec3660c4c2f8e65b51a1ab35fa7ea/content/guild-rpg-case-study.md'
const ORIGINAL_CONTEXT = 'https://github.com/asasvirtuais/asasvirtuais/blob/ff6148eb6c4ec3660c4c2f8e65b51a1ab35fa7ea/app/guild-rpg/case-study.tsx'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title: name, description, url, siteName: 'asasvirtuais', images: [{ url: '/og/never-broke-architecture.png', width: 1200, height: 630, alt: 'Never Broke Architecture: Guild RPG, a multi-tenant app built with AI in about ten working days on asasvirtuais' }], type: 'article' },
  twitter: { card: 'summary_large_image', title: name, description, images: ['/og/never-broke-architecture.png'] },
}

const stats = [
  ['5', 'full-app refactors', 'each done in a day or less, while features kept shipping'],
  ['50', 'schema changes', 'the data model kept changing, and the screens kept up'],
  ['48', 'authorization changes', 'each rule found and changed in the one place it lives'],
  ['19', 'tables', 'an internal economy, group activities and a game engine'],
  ['240', 'commits', 'the last feature built the same way as the first'],
  ['~10', 'working days', 'October 1–12, 2026'],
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
    author: { '@type': 'Person', name: 'Ícaro Capobianco', url: 'https://asasvirtuais.dev' },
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
              I built Guild RPG with AI in about ten working days. Each guild has its own economy, group activities and a game engine.
              During the build I redesigned how players acquire and own items. The architecture I started with was still in place when the complete MVP went live.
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
              <div key={label}>
                <dt>{label}</dt>
                <dd><strong>{n}</strong><span>{note}</span></dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="nb-publication" aria-labelledby="nb-publication-title">
          <h2 className="nb-kicker" id="nb-publication-title">Project background · October 2026</h2>
          <p className="nb-context">
            We modeled Guild RPG on how Adventurers League guilds organized games on Discord. We built it in about ten working days using Claude Code, mostly from a phone.
          </p>
          <p><strong>240</strong> commits by the agent · <strong>0</strong> lines of code changed by hand.</p>
          <p>
            <a href={ORIGINAL_ARTICLE} target="_blank" rel="noreferrer">Read the original case study ↗</a>
            {' · '}
            <a href={ORIGINAL_CONTEXT} target="_blank" rel="noreferrer">Original introduction and results ↗</a>
          </p>
        </aside>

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
              I designed asasvirtuais for junior developers building one feature at a time. Guild RPG gave me a way to test those same architectural decisions with AI, across independent sessions and a substantial change in the product.
            </p>
            <div className="nb-links">
              <a href="/framework">Framework overview</a>
              <a href="/docs/getting-started">Getting started</a>
              <a href="/docs/comparison">Comparison</a>
              <a href="/discover-while-building-it">Discover While Building It, the second case study</a>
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
