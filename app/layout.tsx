import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import PageTransition from '@/components/PageTransition'
import LoadingScreen from '@/components/LoadingScreen'
import BackToTop from '@/components/BackToTop'

const siteUrl = 'https://akiyamastudio.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Akiyama Studio — Web Design & Development · Los Santos',
    template: '%s | Akiyama Studio',
  },
  description:
    'Yuki Akiyama builds premium websites for Los Santos businesses. From brand sites to full e-commerce platforms. Starting at $200,000.',
  keywords: [
    'web design',
    'web development',
    'Los Santos',
    'Yuki Akiyama',
    'Akiyama Studio',
    'San Andreas',
  ],
  authors: [{ name: 'Yuki Akiyama' }],
  creator: 'Yuki Akiyama',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Akiyama Studio',
    title: 'Akiyama Studio — Web Design & Development · Los Santos',
    description:
      'Yuki Akiyama builds premium websites for Los Santos businesses. From brand sites to full e-commerce platforms. Starting at $200,000.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Akiyama Studio — Web Design & Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akiyama Studio — Web Design & Development · Los Santos',
    description:
      'Yuki Akiyama builds premium websites for Los Santos businesses. Starting at $200,000.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Noto+Serif+JP:wght@200;300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <LoadingScreen />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <BackToTop />
      </body>
    </html>
  )
}
