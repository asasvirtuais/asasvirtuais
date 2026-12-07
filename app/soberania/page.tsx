import type { Metadata } from 'next'
import { SoberaniaPage } from './soberania-page'

const title = 'Fomento, crédito e regulação: preparação para empresas brasileiras — Asas Virtuais'
const description =
  'Engenharia nacional sediada em São Paulo: ajudamos empresas e negócios a se estruturarem para acessar crédito e fomento à inovação e a reduzir a exposição a custos em moeda forte, em alinhamento técnico com as diretrizes vigentes.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://asasvirtuais.com/soberania' },
  openGraph: { title, description, url: 'https://asasvirtuais.com/soberania', siteName: 'Asas Virtuais', type: 'website', locale: 'pt_BR', images: [{ url: '/og/asasvirtuais-com.png', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/asasvirtuais-com.png'] },
}

export default function Page() {
  return <SoberaniaPage />
}
