import { Metadata } from 'next'

export const METADATA_BASE = new URL('https://portfolioo-lilac-six.vercel.app')

export const SiteMetadata: Metadata = {
  title: 'Portfolio',
  description: 'Experimental industrial editorial / digital brutalist portfolio. THINGS I BUILD. IDEAS I TEST. WORLDS I CREATE.',
  keywords: ['developer', 'portfolio', 'projects', 'web development'],
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Portfolio',
    description: 'Experimental industrial editorial / digital brutalist portfolio. THINGS I BUILD. IDEAS I TEST. WORLDS I CREATE.',
    url: 'https://portfolioo-lilac-six.vercel.app',
    siteName: 'Portfolio',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio',
    description: 'Experimental industrial editorial / digital brutalist portfolio. THINGS I BUILD. IDEAS I TEST. WORLDS I CREATE.',
    images: ['/og-image.svg'],
  },
}