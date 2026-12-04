import type { Metadata } from 'next'
import { fontClasses } from '@/lib/fonts'
import Landing from './landing'

const title = 'Asas Virtuais — Architecture Coding Agents Cannot Break'
const description =
  'Applied coding-agent software consultancy and creator of asasvirtuais: the deterministic, feature-driven React 19 and TypeScript framework unifying Zod schemas, forms, Server Actions, per-table security middleware, and reactive state.'
const image = { url: 'https://asasvirtuais.com/og/asasvirtuais-com.png', width: 1200, height: 630, alt: 'Asas Virtuais — Deterministic Architecture for Coding Agents' }

export const metadata: Metadata = {
  metadataBase: new URL('https://asasvirtuais.com'),
  title,
  description,
  keywords: [
    'Asas Virtuais',
    'asasvirtuais',
    'React 19 framework',
    'Next.js architecture',
    'coding agents',
    'Claude Code',
    'OpenAI Codex',
    'AGENTS.md',
    'Model Context Protocol',
    'feature-driven development',
    'TypeScript framework',
  ],
  alternates: {
    canonical: 'https://asasvirtuais.com',
    types: {
      'text/plain': 'https://asasvirtuais.com/llms.txt',
      'application/json': 'https://asasvirtuais.com/.well-known/agent-card.json',
    },
  },
  openGraph: { title, description, url: 'https://asasvirtuais.com', siteName: 'Asas Virtuais', type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image.url] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': 'https://asasvirtuais.com/#organization',
      name: 'Asas Virtuais',
      url: 'https://asasvirtuais.com',
      logo: 'https://asasvirtuais.com/brand/logo-light.png',
      slogan: 'Fast like AI, safe like engineering.',
      description:
        'Applied coding-agent software consultancy and creator of asasvirtuais, the deterministic feature-driven React 19 and TypeScript architecture framework. Partnered with Fast Track BTA (https://fasttrackbta.us) for 1–5 business day custom software delivery.',
      email: 'icaro@asasvirtuais.dev',
      founder: { '@type': 'Person', name: 'Ícaro Capobianco', url: 'https://asasvirtuais.com' },
      sameAs: [
        'https://www.linkedin.com/company/asasvirtuaiscom',
        'https://github.com/asasvirtuais',
        'https://github.com/asasvirtuais/asasvirtuais-framework',
        'https://www.npmjs.com/package/asasvirtuais',
      ],
      knowsAbout: [
        'Autonomous coding agents',
        'Feature-Driven Development',
        'React 19',
        'Next.js App Router',
        'TypeScript software architecture',
        'Model Context Protocol (MCP)',
        'asasvirtuais framework',
      ],
      owns: { '@id': 'https://asasvirtuais.com/framework#software' },
    },
    {
      '@type': 'SoftwareSourceCode',
      '@id': 'https://asasvirtuais.com/framework#software',
      name: 'asasvirtuais',
      url: 'https://asasvirtuais.com/framework',
      codeRepository: 'https://github.com/asasvirtuais/asasvirtuais-framework',
      programmingLanguage: ['TypeScript', 'React'],
      runtimePlatform: 'Next.js',
      isAccessibleForFree: true,
      license: 'https://asasvirtuais.com/docs/license',
      description:
        'Deterministic, feature-driven React 19 and TypeScript framework unifying Zod schemas, declarative forms, Next.js Server Actions, per-table security middleware, and reactive client indexing.',
      maintainer: { '@id': 'https://asasvirtuais.com/#organization' },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://asasvirtuais.com/#website',
      name: 'Asas Virtuais',
      url: 'https://asasvirtuais.com',
      publisher: { '@id': 'https://asasvirtuais.com/#organization' },
    },
  ],
}

export default function Home() {
  return (
    <div className={fontClasses}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Landing />
    </div>
  )
}
