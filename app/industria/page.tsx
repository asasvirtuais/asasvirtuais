import type { Metadata } from 'next'
import { IndustriaPage } from './industria-page'

const title = 'Demonstração · Configurador industrial — Asas Virtuais'
const description = 'Configure uma cortadora a laser fictícia e acompanhe a ficha técnica e a cotação.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://asasvirtuais.com/industria' },
  openGraph: { title, description, url: 'https://asasvirtuais.com/industria', siteName: 'Asas Virtuais', type: 'website', locale: 'pt_BR', images: [{ url: '/og/asasvirtuais-com.png', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/asasvirtuais-com.png'] },
}

export default function Page() {
  return <IndustriaPage />
}
