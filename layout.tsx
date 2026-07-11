import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Powder Kote Whitsundays | Premium Aluminium, Stainless Steel & Glass Fabrication',
  description: 'Premium fabrication & installation of aluminium, stainless steel & glass products for residential & commercial. Serving Whitsundays to Townsville, North Queensland.',
  generator: 'v0.app',
  keywords: 'aluminium fabrication, stainless steel, glass fencing, balustrades, pool fencing, Whitsundays, Airlie Beach, Townsville',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Powder Kote Whitsundays | Premium Fabrication',
    description: 'Design, fabricate & install premium aluminium, stainless steel & glass products.',
    type: 'website',
    url: 'https://powderkote.com.au',
    siteName: 'Powder Kote Whitsundays',
    images: [{
      url: '/images/balustrade-hero.jpg',
      width: 1200,
      height: 630,
      alt: 'Powder Kote Whitsundays - Premium Fabrication'
    }]
  }
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0054AA' },
    { media: '(prefers-color-scheme: dark)', color: '#0054AA' },
  ],
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background scroll-smooth">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
