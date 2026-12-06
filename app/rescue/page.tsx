import type { Metadata } from 'next'
import { RescuePage } from './rescue-page'

const title = 'Technological Rescue for Your Business — Asas Virtuais'
const description =
  'Software stuck, abandoned or falling apart? We take over the technology, rebuild it on a solid foundation, and guide it for you. You deal with a senior engineer, by email.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://asasvirtuais.com/rescue',
    languages: { en: 'https://asasvirtuais.com/rescue', 'pt-BR': 'https://asasvirtuais.com/resgate' },
  },
  openGraph: { title, description, url: 'https://asasvirtuais.com/rescue', siteName: 'Asas Virtuais', type: 'website' },
}

export default function Page() {
  return <><RescuePage lang="en" /></>
}
