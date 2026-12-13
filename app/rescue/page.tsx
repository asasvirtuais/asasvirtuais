import type { Metadata } from 'next'
import { RescuePage } from './rescue-page'

const title = 'Software recovery — Asas Virtuais'
const description = 'Discuss repairs, a rewrite or ongoing support directly with Ícaro Capobianco.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://asasvirtuais.com/rescue',
    languages: { en: 'https://asasvirtuais.com/rescue', 'pt-BR': 'https://asasvirtuais.com/resgate' },
  },
  openGraph: { title, description, url: 'https://asasvirtuais.com/rescue', siteName: 'Asas Virtuais', type: 'website', images: [{ url: '/og/rescue.png', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/rescue.png'] },
}

export default function Page() {
  return <><RescuePage lang="en" /></>
}
