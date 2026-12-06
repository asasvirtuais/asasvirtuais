import type { Metadata } from 'next'
import { CartoriosPage } from './cartorios-page'

const title = 'Sites e portais para cartórios, acessíveis e em conformidade — Asas Virtuais'
const description =
  'Modernizamos o digital de cartórios de Notas, Registro de Imóveis, Registro Civil, Protesto e Títulos e Documentos: acessibilidade, LGPD, transparência e atendimento claro ao cidadão. Veja uma demonstração funcional.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://asasvirtuais.com/cartorios' },
  openGraph: { title, description, url: 'https://asasvirtuais.com/cartorios', siteName: 'Asas Virtuais', type: 'website', locale: 'pt_BR', images: [{ url: '/og/asasvirtuais-com.png', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/asasvirtuais-com.png'] },
}

export default function Page() {
  return <CartoriosPage />
}
