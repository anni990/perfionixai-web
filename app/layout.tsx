import type { Metadata, Viewport } from 'next'
import { Inter, Poppins, Playfair_Display } from 'next/font/google'
import './globals.css'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import JsonLd from '@/components/JsonLd'
import dynamic from 'next/dynamic'
import {
  SITE_URL,
  SITE_NAME,
  HOME_TITLE,
  HOME_DESCRIPTION,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_LOGO,
  SEO_KEYWORDS,
  FOUNDER,
  GOOGLE_SITE_VERIFICATION,
  BING_SITE_VERIFICATION,
} from '@/lib/siteConfig'

// Lazy load ChatWidget for better INP/LCP performance
const ChatWidget = dynamic(() => import('@/components/ChatWidget'), {
  ssr: false,
  loading: () => null,
})

// Navigation loader
const NavigationLoader = dynamic(() => import('@/components/NavigationLoader'), {
  ssr: false,
})

// Optimize font loading with display swap (self-hosted by next/font)
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
})

function buildVerificationMetadata(): Metadata['verification'] | undefined {
  const verification: NonNullable<Metadata['verification']> = {}
  if (GOOGLE_SITE_VERIFICATION) {
    verification.google = GOOGLE_SITE_VERIFICATION
  }
  if (BING_SITE_VERIFICATION) {
    verification.other = {
      'msvalidate.01': BING_SITE_VERIFICATION,
    }
  }
  return Object.keys(verification).length > 0 ? verification : undefined
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  authors: [
    { name: SITE_NAME, url: SITE_URL },
    { name: FOUNDER.name, url: SITE_URL },
  ],
  creator: `${FOUNDER.name} - ${SITE_NAME}`,
  publisher: SITE_NAME,
  category: 'Technology',
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      'en-IN': SITE_URL,
      'en-US': SITE_URL,
    },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    siteName: SITE_NAME,
    locale: 'en_IN',
    emails: [CONTACT_EMAIL],
    phoneNumbers: [CONTACT_PHONE],
    images: [
      {
        url: SITE_LOGO,
        width: 512,
        height: 512,
        alt: `${SITE_NAME} — AI Development & Consulting Company in Nagpur`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    site: '@PerfionixAI',
    creator: '@PerfionixAI',
    images: {
      url: SITE_LOGO,
      alt: `${SITE_NAME} Logo`,
    },
  },
  verification: buildVerificationMetadata(),
  icons: {
    icon: [
      { url: '/cropped_circle_image.png', sizes: '32x32', type: 'image/png' },
      { url: '/cropped_circle_image.png', sizes: '16x16', type: 'image/png' },
      { url: '/cropped_circle_image.png', sizes: '192x192', type: 'image/png' },
      { url: '/cropped_circle_image.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/cropped_circle_image.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/cropped_circle_image.png',
  },
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#3b82f6',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${playfair.variable}`}>
      <body className={inter.className} suppressHydrationWarning>
        <NavigationLoader />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
        <JsonLd />
      </body>
    </html>
  )
}
