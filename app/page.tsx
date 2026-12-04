import type { Metadata } from 'next'
import Landing from './landing'

const title = 'ASAS VIRTUAIS'
const description = "Asas Virtuais: applied coding agents consulting and the company behind asasvirtuais, the feature-driven React framework for coding agents and junior developers. Build apps like Lego, not rocket science."
const image = { url: 'https://asasvirtuais.com/og/asasvirtuais-com.png', width: 1200, height: 630, alt: 'Asas Virtuais' }

export const metadata: Metadata = {
  metadataBase: new URL('https://asasvirtuais.com'),
  title,
  description,
  alternates: { canonical: 'https://asasvirtuais.com', types: { 'text/plain': 'https://asasvirtuais.com/llms.txt' } },
  openGraph: { title, description, url: 'https://asasvirtuais.com', siteName: 'Asas Virtuais', type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image.url] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': 'https://asasvirtuais.com/#organization',
  name: 'Asas Virtuais',
  url: 'https://asasvirtuais.com',
  logo: 'https://asasvirtuais.com/brand/logo-light.png',
  slogan: 'Fast like AI, safe like engineering.',
  description: 'Software consulting company for teams building with coding agents. Owns and maintains asasvirtuais, the feature-driven React framework for coding agents and junior developers. Its specialized partner Fast Track BTA (https://fasttrackbta.us) builds apps on it in 1 to 5 business days.',
  email: 'icaro@asasvirtuais.dev',
  founder: { '@type': 'Person', name: 'Ícaro Capobianco', url: 'https://asasvirtuais.dev' },
  sameAs: ['https://www.linkedin.com/company/asasvirtuaiscom', 'https://github.com/asasvirtuais'],
  knowsAbout: ['coding agents', 'Claude Code', 'React', 'Next.js', 'software architecture', 'asasvirtuais'],
  owns: { '@type': 'SoftwareSourceCode', name: 'asasvirtuais', url: 'https://asasvirtuais.com/framework', codeRepository: 'https://github.com/asasvirtuais/asasvirtuais-framework' },
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Landing />
    </>
  )
}
