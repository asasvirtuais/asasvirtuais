import type { Metadata } from 'next'
import { IndustriaPage } from './industria-page'

const title = 'Portais e configuradores para indústria e maquinário — Asas Virtuais'
const description =
  'Fabricantes, importadores e locadoras de equipamentos pesados: transformamos fichas técnicas complexas em portais e configuradores que o comprador entende e que já saem com a cotação montada. Veja a demonstração.'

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
