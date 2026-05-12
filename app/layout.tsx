import type { Metadata, Viewport } from 'next'
import { Inter, Poppins, Space_Grotesk, Playfair_Display, Dancing_Script } from 'next/font/google'
import './globals.css'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import dynamic from 'next/dynamic'
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_LOGO,
  SEO_KEYWORDS,
  FOUNDER
} from '@/lib/siteConfig'

// Lazy load ChatWidget for better performance
const ChatWidget = dynamic(() => import('@/components/ChatWidget'), {
  ssr: false,
  loading: () => null
})

// Navigation loader
const NavigationLoader = dynamic(() => import('@/components/NavigationLoader'), {
  ssr: false
})

// JSON-LD component
const JsonLd = dynamic(() => import('@/components/JsonLd'), {
  ssr: false
})

// Optimize font loading with display swap
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins'
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space'
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair'
})

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dancing'
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Perfionix AI — AI Consulting & Intelligent Solutions | Click4AI, AI Agents | Best AI Company India 2026',
    template: '%s | Perfionix AI'
  },
  description: SITE_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  authors: [
    { name: SITE_NAME, url: SITE_URL },
    { name: FOUNDER.name, url: SITE_URL }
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
      'en-US': SITE_URL,
      'en-IN': SITE_URL
    }
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'Perfionix AI — AI Consulting & Intelligent Solutions | Click4AI, AI Agents & Enterprise AI',
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: 'en_US',
    emails: [CONTACT_EMAIL],
    phoneNumbers: [CONTACT_PHONE],
    images: [
      {
        url: SITE_LOGO,
        width: 512,
        height: 512,
        alt: 'Perfionix AI — AI Consulting Company | Click4AI & AI Products'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Perfionix AI — AI Consulting & Intelligent Innovation | Click4AI & AI Agents',
    description: SITE_DESCRIPTION,
    site: '@PerfionixAI',
    creator: '@PerfionixAI',
    images: {
      url: SITE_LOGO,
      alt: 'Perfionix AI Logo'
    }
  },
  verification: {
    google: 'your-google-verification-code',
  },
  icons: {
    icon: [
      { url: '/cropped_circle_image.png', sizes: '32x32', type: 'image/png' },
      { url: '/cropped_circle_image.png', sizes: '16x16', type: 'image/png' },
      { url: '/cropped_circle_image.png', sizes: '192x192', type: 'image/png' },
      { url: '/cropped_circle_image.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [
      { url: '/cropped_circle_image.png', sizes: '180x180', type: 'image/png' }
    ],
    shortcut: '/cropped_circle_image.png'
  },
  manifest: '/manifest.json'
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
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${spaceGrotesk.variable} ${playfair.variable} ${dancingScript.variable}`}>

      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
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
