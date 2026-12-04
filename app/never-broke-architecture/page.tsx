import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { Metadata } from 'next'
import { CaseStudy } from './case-study'

const title = 'Case study: the architecture never broke | asasvirtuais'
const description = 'Case study: an autonomous coding agent built Guild RPG, a live multi-tenant platform, strictly within the asasvirtuais framework across 240 commits. The architecture never broke.'

const url = 'https://asasvirtuais.com/never-broke-architecture'

export const metadata: Metadata = {
  metadataBase: new URL('https://asasvirtuais.com'),
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: 'Asas Virtuais', images: [{ url: '/software/guild-rpg.png' }], type: 'article' },
  twitter: { card: 'summary_large_image', title, description, images: ['/software/guild-rpg.png'] },
}

export default async function GuildRPGCaseStudyPage() {
  const markdown = await readFile(path.join(process.cwd(), 'content/guild-rpg-case-study.md'), 'utf8')
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Never Broke Architecture: a coding agent built a live multi-tenant SaaS on asasvirtuais',
    description,
    url,
    image: 'https://asasvirtuais.com/software/guild-rpg.png',
    inLanguage: 'en',
    author: { '@type': 'Person', name: 'Ícaro Capobianco', url: 'https://asasvirtuais.dev' },
    publisher: { '@type': 'Organization', name: 'Asas Virtuais', url: 'https://asasvirtuais.com' },
    about: [
      { '@type': 'SoftwareSourceCode', name: 'asasvirtuais', codeRepository: 'https://github.com/asasvirtuais/asasvirtuais-framework' },
      { '@type': 'SoftwareApplication', name: 'Guild RPG', url: 'https://guildrpg.vercel.app', applicationCategory: 'GameApplication' },
    ],
  }
  return (
    <div lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <CaseStudy markdown={markdown} />
    </div>
  )
}
