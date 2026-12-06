import type { Metadata } from 'next'
import { RescuePage } from './rescue-page'

const title = 'Technological Rescue for Your Business — Asas Virtuais'
const description =
  'Software stuck, abandoned or falling apart? We take over the technology, rebuild it on a foundation made to last 5 years, and run it for you, through your own AI assistant.'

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
