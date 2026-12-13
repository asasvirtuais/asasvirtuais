import type { Metadata } from 'next'

const title = 'Ícaro Capobianco — Full-stack engineer and technical lead'
const description =
  'Independent software engineer, fractional CTO and AI technical lead based in São Paulo. Creator of the asasvirtuais framework and Guild RPG.'

export const metadata: Metadata = {
  metadataBase: new URL('https://asasvirtuais.dev'),
  title,
  description,
  alternates: { canonical: 'https://asasvirtuais.dev' },
  openGraph: { title, description, url: 'https://asasvirtuais.dev', siteName: 'Ícaro Capobianco', type: 'website' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
