import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'

// The brand type: IBM Plex Sans, with Plex Mono for code.
export const plexSans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-plex-sans', display: 'swap' })
export const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono', display: 'swap' })
export const fontClasses = `${plexSans.variable} ${plexMono.variable}`
