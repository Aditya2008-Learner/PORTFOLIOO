import '../styles/globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import CustomCursor from '@/components/cursor/CustomCursor'
import Navigation from '@/components/navigation/Navigation'
import ScrollProgressAndTop from '@/components/navigation/ScrollProgressAndTop'
import { METADATA_BASE } from '@/lib/metadata'
import TransitionProvider from '@/components/animations/TransitionProvider'
import ScrollTriggerProvider from '@/components/animations/ScrollTriggerProvider'
import GSAPProvider from '@/components/animations/GSAPProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '700'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Portfolio',
    template: `%s | Portfolio`,
  },
  description: 'Experimental industrial editorial / digital brutalist portfolio. THINGS I BUILD. IDEAS I TEST. WORLDS I CREATE.',
  keywords: ['developer', 'portfolio', 'projects', 'web development'],
  metadataBase: METADATA_BASE,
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head />
      <body className="min-h-screen bg-obsidian text-bone font-body transition-colors duration-300 overflow-x-hidden selection:bg-signal-orange selection:text-obsidian relative">
        <div className="bg-grain" aria-hidden="true" />
        <Link href="#main-content" className="skip-to-content">
          Skip to content
        </Link>

        <GSAPProvider>
          <ScrollTriggerProvider>
            <Navigation />
            <ScrollProgressAndTop />
            <main id="main-content" tabIndex={-1} className="focus:outline-none">
              <TransitionProvider>{children}</TransitionProvider>
            </main>
            <CustomCursor />
          </ScrollTriggerProvider>
        </GSAPProvider>
      </body>
    </html>
  )
}
