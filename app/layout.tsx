import React from 'react'
import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import './theme.css'
import { ColorSchemeScript } from '@mantine/core'
import { Provider } from '@/components/ui/provider'
import { Analytics } from '@vercel/analytics/react'

import { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'

// Montserrat matches the brand wordmark; Inter carries executive copy.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const montserrat = Montserrat({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-montserrat', display: 'swap' })

const title = 'Asas Virtuais — Applied Coding-Agent Engineering & the asasvirtuais Framework'
const description =
  'Asas Virtuais is an applied coding-agent software consultancy and creator of asasvirtuais, a feature-driven framework of architectural decisions on which a junior developer or an AI agent builds complete apps without tech debt piling up.'

export const metadata: Metadata = {
  metadataBase: new URL('https://asasvirtuais.com'),
  title,
  description,
  alternates: {
    types: {
      'text/plain': 'https://asasvirtuais.com/llms.txt',
    },
  },
  openGraph: {
    title,
    description,
    images: [{ url: '/og/asasvirtuais-com.png', width: 1200, height: 630, alt: 'Asas Virtuais' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/asasvirtuais-com.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="dark" />
      </head>
      <body>
        <Provider>
          {children}
        </Provider>
        <Analytics />
      </body>
    </html>
  )
}
