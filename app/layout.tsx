import '../styles/globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import CustomCursor from '@/components/cursor/CustomCursor'
import Navigation from '@/components/navigation/Navigation'
import { METADATA_BASE } from '@/lib/metadata'
import TransitionProvider from '@/components/animations/TransitionProvider'
import ScrollTriggerProvider from '@/components/animations/ScrollTriggerProvider'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '700'],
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
    default: 'Aditya -- Developer Portfolio',
    template: `%s | Aditya`,
  },
  description: 'Experimental personal developer portfolio showcasing projects and craft',
  keywords: ['developer', 'portfolio', 'projects', 'web development'],
  metadataBase: METADATA_BASE,
  openGraph: {
    title: 'Aditya -- Developer Portfolio',
    description: 'Experimental personal developer portfolio showcasing projects and craft',
    url: 'https://aditya.portfolio',
    siteName: 'Aditya Portfolio',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Aditya Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aditya -- Developer Portfolio',
    description: 'Experimental personal developer portfolio showcasing projects and craft',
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
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head />
      <body className="min-h-screen bg-obsidian text-off-white font-body transition-colors duration-300 overflow-x-hidden">
        {/* Skip to Content Link for Accessibility */}
        <Link href="#main-content" className="skip-to-content sr-only focus:not:sr-only focus:first-child" tabIndex={0}>
          Skip to content
        </Link>

        <ScrollTriggerProvider>
          <TransitionProvider>
            <Navigation />
            <main id="main-content" tabIndex={-1} className="focus:outline-none">
              {children}
            </main>
            <CustomCursor />
          </TransitionProvider>
        </ScrollTriggerProvider>
      </body>
    </html>
  )
}