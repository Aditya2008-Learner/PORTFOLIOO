import { Metadata } from 'next'

export const METADATA_BASE = new URL('https://aditya.portfolio')

export const SiteMetadata: Metadata = {
  title: 'Aditya Portfolio',
  description: 'Experimental personal developer portfolio showcasing projects and craft',
  keywords: ['developer', 'portfolio', 'projects', 'web development'],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
}