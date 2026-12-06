import type { Metadata } from 'next'

const title = 'Ícaro Capobianco — Fractional CTO'
const description =
  'Fractional CTO for founders: an MVP in about five days, technical leadership by one call a week and email, and a product built to be maintained for 5 years.'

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
