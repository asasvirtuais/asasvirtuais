import type { Metadata } from 'next'
import { RescuePage } from '../rescue/rescue-page'

const title = 'Resgate tecnológico para o seu negócio — Asas Virtuais'
const description =
  'Software travado, abandonado ou desmoronando? Assumimos a tecnologia, reconstruímos sobre uma base feita para durar 5 anos e cuidamos dela por você, pelo seu assistente de IA.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://asasvirtuais.com/resgate',
    languages: { en: 'https://asasvirtuais.com/rescue', 'pt-BR': 'https://asasvirtuais.com/resgate' },
  },
  openGraph: { title, description, url: 'https://asasvirtuais.com/resgate', siteName: 'Asas Virtuais', type: 'website', locale: 'pt_BR' },
}

export default function Page() {
  return <><RescuePage lang="pt" /></>
}
