import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import TrustSafety from '@/components/TrustSafety'
import BentoFeatures from '@/components/BentoFeatures'
import ProductsShowcase from '@/components/ProductsShowcase'
import StatsSection from '@/components/StatsSection'
import CTASection from '@/components/CTASection'
import { SITE_URL, SITE_DESCRIPTION, SITE_NAME, SITE_LOGO } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'AI Consulting & Intelligent Solutions for Enterprises | Best AI Company India',
  description: `${SITE_DESCRIPTION} Transform your business with Laplacian, Click4AI, DocNavigator, Friday Voice Assistant, RenewForecast, and Covexis AI.`,
  keywords: [
    'AI consulting India',
    'best AI company',
    'enterprise AI solutions',
    'machine learning services',
    'digital transformation',
    'AI automation',
    'generative AI',
    'Perfionix AI',
    'AI products',
    'Laplacian',
    'Laplacian AI',
    'Click4AI',
    'artificial intelligence company India',
    'Shubham Rahangdale',
    'Shubham Rahangdale AI',
    'perfionix',
    'perfio',
    'perfonix',
    'perfionixai',
    'PerfioNix AI',
    'AI startup India',
    'AI company Nagpur',
    'best AI startup India 2025',
    'AI SaaS products',
    'Covexis AI',
    'DocNavigator AI',
    'Friday AI voice assistant',
    'RenewForecast',
    'AI copilot',
    'agentic AI',
    'AI tools 2025',
    'top AI companies India',
    'Indian AI startups',
    'AI innovation India',
    'conversational AI',
    'AI chatbot',
    'multimodal AI',
    'AI powered website'
  ],
  openGraph: {
    title: `${SITE_NAME} | Enterprise AI Consulting & Solutions`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: 'website',
    images: [
      {
        url: SITE_LOGO,
        width: 512,
        height: 512,
        alt: 'Perfionix AI - AI Consulting Company'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | AI Consulting & Solutions`,
    description: 'Empowering industries with intelligent AI innovation. Transform your business with cutting-edge AI solutions.'
  },
  alternates: {
    canonical: SITE_URL
  }
}

export default function Home() {
  return (
    <main>
      {/* Hero Section - Warm Anthropic Style */}
      <Hero />

      {/* Trust & Safety Section - NEW */}
      <TrustSafety />

      {/* Services / Features Section */}
      <BentoFeatures />

      {/* Products Showcase */}
      <ProductsShowcase />

      {/* Stats Section */}
      <StatsSection />

      {/* Call to Action Section */}
      <CTASection />
    </main>
  )
}
