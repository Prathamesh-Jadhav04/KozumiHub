import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from 'next/font/google'
import '@/styles/globals.css'
import { RootProviders } from '@/providers/root-providers'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'

/* ── Font Configuration ──────────────────────────────────── */

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
  preload: true,
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
  preload: true,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
})

/* ── Metadata ────────────────────────────────────────────── */

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? 'https://kozumihub.app'
  ),
  title: {
    default: 'KozumiHub — Discover What Moves You',
    template: '%s | KozumiHub',
  },
  description:
    'A cinematic entertainment discovery platform for anime, movies, books, games, and podcasts. Find your next obsession.',
  keywords: [
    'anime',
    'movies',
    'tv shows',
    'books',
    'games',
    'podcasts',
    'entertainment',
    'discovery',
    'recommendations',
  ],
  authors: [{ name: 'KozumiHub' }],
  creator: 'KozumiHub',
  publisher: 'KozumiHub',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'KozumiHub',
    title: 'KozumiHub — Discover What Moves You',
    description:
      'A cinematic entertainment discovery platform for anime, movies, books, games, and podcasts.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'KozumiHub — Discover What Moves You',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KozumiHub — Discover What Moves You',
    description:
      'A cinematic entertainment discovery platform for anime, movies, books, games, and podcasts.',
    images: ['/og-image.jpg'],
    creator: '@kozumihubapp',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: '#0b0c0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: 'dark',
}

/* ── Root Layout ─────────────────────────────────────────── */

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorantGaramond.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-background text-foreground antialiased">
        <RootProviders>
          {/* Skip to main content for accessibility */}
          <a
            href="#main-content"
            className="
              sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4
              focus:z-[9999] focus:rounded-md focus:bg-primary focus:px-4
              focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground
            "
          >
            Skip to main content
          </a>

          {/* Global navigation */}
          <Navbar />

          {/* Main content */}
          <main id="main-content" className="flex-1">
            {children}
          </main>

          {/* Global footer */}
          <Footer />
        </RootProviders>
      </body>
    </html>
  )
}
