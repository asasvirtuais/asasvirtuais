import type { Metadata } from 'next'
import { RescuePage } from '../rescue/rescue-page'

const title = 'Recuperação de sistemas — Asas Virtuais'
const description = 'Converse com Ícaro Capobianco sobre reparos, reescrita ou suporte para o seu sistema.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://asasvirtuais.com/resgate',
    languages: { en: 'https://asasvirtuais.com/rescue', 'pt-BR': 'https://asasvirtuais.com/resgate' },
  },
  openGraph: { title, description, url: 'https://asasvirtuais.com/resgate', siteName: 'Asas Virtuais', type: 'website', locale: 'pt_BR', images: [{ url: '/og/resgate.png', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/resgate.png'] },
}

export default function Page() {
  return <><RescuePage lang="pt" /></>
}
