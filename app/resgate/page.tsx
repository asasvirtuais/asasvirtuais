import type { Metadata } from 'next'
import { RescuePage } from '../rescue/rescue-page'

const title = 'Resgate tecnológico para o seu negócio — Asas Virtuais'
const description =
  'Software travado, abandonado ou desmoronando? Assumimos a tecnologia, reconstruímos sobre uma base sólida e orientamos você. Quem atende é um engenheiro sênior, por e-mail.'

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
