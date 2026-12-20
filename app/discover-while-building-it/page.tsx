import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Metadata } from 'next'
import '@/components/site/site.css'
import '../docs/docs.css'
import '../never-broke-architecture/case-study.css'
import { fontClasses } from '@/lib/fonts'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import { Markdown, headings } from '@/components/site/markdown'
import { Toc } from '../docs/toc'
import { SITE, REPO, FAST_TRACK } from '@/lib/docs'

const name = 'Discover While Building It'
const title = `${name} | asasvirtuais`
const description =
  'One engineer and the asasvirtuais framework took Quick Roleplays, an AI character chat, from the first commit to a product ready to take payments in five days, with the product itself defined during those same five days.'
const url = `${SITE}/discover-while-building-it`
const ogTitle = 'Discover While Building It: an AI product shipped in 5 days, defined along the way'
const ogDescription =
  'Quick Roleplays went from first commit to taking payments in five days, while the product itself was still being worked out: 23 schema changes, 5 AI providers swapped, nearly 10,000 lines written and thrown away.'
const image = { url: '/og/discover-while-building-it.png', width: 1200, height: 630, alt: 'Discover While Building It: Quick Roleplays, built on asasvirtuais in five days, 23 schema changes and nearly 10,000 lines thrown away along the way' }

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title: ogTitle, description: ogDescription, url, siteName: 'asasvirtuais', images: [image], type: 'article' },
  twitter: { card: 'summary_large_image', title: ogTitle, description: ogDescription, images: [image.url] },
}

const stats = [
  ['5', 'days', 'from the first commit to a product ready to take payments'],
  ['4', 'tables', 'the same four from the first night, in production'],
  ['23', 'schema changes', 'while the product was still being worked out'],
  ['141', 'commits', 'about 17,700 lines written, nearly 10,000 of them later removed'],
  ['5', 'generation providers', 'each swap stayed in the generation layer and in Settings'],
  ['~1', 'hour for billing', 'accounts and credit packs through Mercado Pago, Pix and card'],
] as const

const tables = ['characters', 'sessions', 'messages', 'scenes'] as const

export default async function DiscoverWhileBuildingItPage() {
  const markdown = await readFile(path.join(process.cwd(), 'content/quick-roleplays-case-study.md'), 'utf8')
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: name,
    description,
    url,
    image: `${SITE}${image.url}`,
    inLanguage: 'en',
    author: { '@type': 'Person', name: 'Ícaro Capobianco', url: 'https://asasvirtuais.dev' },
    publisher: { '@type': 'Organization', name: 'Asas Virtuais', url: SITE },
    about: [
      { '@type': 'SoftwareSourceCode', name: 'asasvirtuais', codeRepository: REPO, url: `${SITE}/framework` },
      { '@type': 'SoftwareApplication', name: 'Quick Roleplays', applicationCategory: 'EntertainmentApplication' },
    ],
    isPartOf: { '@type': 'CreativeWorkSeries', name: 'asasvirtuais case studies', url: SITE },
  }

  return (
    <div className={`sx ${fontClasses}`} lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader />
      <main id="main">
        <section className="nb-hero" aria-labelledby="nb-title">
          <div>
            <p className="nb-kicker">Case study · asasvirtuais · second of two</p>
            <h1 id="nb-title">{name}.</h1>
            <p className="nb-lead">
              One engineer and the asasvirtuais framework took Quick Roleplays, an AI character chat, from the first commit to a product ready to take payments in five days, with the product itself defined during those same five days.
            </p>
            <div className="nb-ctas">
              <a className="sx-btn" href="/docs/getting-started">Start building</a>
              <a className="sx-btn alt" href="/never-broke-architecture">Read the first case study</a>
            </div>
          </div>
          <figure className="nb-shot nb-schema">
            <ol aria-label="The four tables of Quick Roleplays">
              {tables.map(t => (
                <li key={t}>
                  <b>{t}</b>
                  <span>schema · providers · middleware</span>
                </li>
              ))}
            </ol>
            <figcaption>Four tables from the first night, through 23 schema changes</figcaption>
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
          <h2 className="nb-kicker" id="nb-publication-title">How it relates to the first case study</h2>
          <p className="nb-context">
            For Guild RPG, we could follow how Adventurers League guilds organized games on Discord. For Quick Roleplays, we knew the experience we wanted but had no clear way to achieve it. We tested different ways to choose who speaks next, guide the dialogue and revise a scene until we found an approach that worked.
          </p>
          <p>
            <a href="/never-broke-architecture">Never Broke Architecture</a> showed the architecture holding through ten days of changing requirements on Guild RPG.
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
              asasvirtuais is designed so that a junior developer or an AI agent makes the structural decisions a senior engineer would make, consistently, without being told each time.
            </p>
            <div className="nb-links">
              <a href="/framework">Framework overview</a>
              <a href="/docs/getting-started">Getting started</a>
              <a href="/docs/comparison">Comparison</a>
              <a href="/never-broke-architecture">Never Broke Architecture</a>
              <a href={REPO} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </section>

        <section className="nb-company" aria-label="Asas Virtuais">
          <p>
            <b>Asas Virtuais</b> makes and maintains asasvirtuais and helps teams adopt it.{' '}
            <a href="/">Visit Asas Virtuais</a> · <a href="/docs/hire">Consulting</a>
          </p>
          <p>Need an app built on it? Our partner <a href={FAST_TRACK}>Fast Track BTA</a> builds asasvirtuais apps in one to five business days.</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
