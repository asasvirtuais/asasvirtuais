import type { Metadata } from 'next'
import { SoberaniaPage } from './soberania-page'

const title = 'Soberania Digital, Governança de IA e Engenharia de Software em São Paulo — Asas Virtuais'
const description =
  'Engenharia nacional sediada em São Paulo: sistemas corporativos com código-fonte próprio, arquitetura auditável e governança determinística de agentes de IA, estruturados em alinhamento técnico com LGPD, fomento à inovação e regulação de IA.'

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
