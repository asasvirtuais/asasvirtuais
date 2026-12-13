import type { Metadata } from 'next'
import { CartoriosPage } from './cartorios-page'

const title = 'Demonstração · Portal de cartório — Asas Virtuais'
const description = 'Experimente a consulta de documentos, os controles de acessibilidade e a simulação de atendimento de um cartório fictício.'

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
