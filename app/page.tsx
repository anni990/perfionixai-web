import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import TrustedBy from '@/components/TrustedBy'
import TrustSafety from '@/components/TrustSafety'
import BentoFeatures from '@/components/BentoFeatures'

import StatsSection from '@/components/StatsSection'
import CTASection from '@/components/CTASection'
import { SITE_URL, SITE_DESCRIPTION, SITE_NAME, SITE_LOGO } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'AI Consulting & Intelligent Solutions for Enterprises | Click4AI | Best AI Company India 2026 | Perfionix AI',
  description: `${SITE_DESCRIPTION} Transform your business with Click4AI, Laplacian, DocNavigator, Friday Voice Assistant, RenewForecast, and Covexis AI — top trending AI products by Perfionix AI.`,
  keywords: [
    // Brand & Core
    'Perfionix AI',
    'AI consulting India',
    'AI consulting',
    'best AI company',
    'best AI company India',
    'best AI company India 2026',
    'enterprise AI solutions',
    'machine learning services',
    'digital transformation',
    'AI automation',
    'generative AI',
    'artificial intelligence company India',

    // Click4AI — Product by Perfionix AI
    'Click4AI',
    'Click4AI platform',
    'Click4AI by Perfionix AI',
    'Click4AI AI tool',
    'Click4AI productivity',
    'Click4AI coding assistant',
    'Click4AI review',
    'Click4AI demo',
    'Click4AI features',

    // Other Products
    'Laplacian',
    'Laplacian AI',
    'Covexis AI',
    'DocNavigator AI',
    'Friday AI voice assistant',
    'RenewForecast',
    'AI products',
    'AI SaaS products',

    // Trending 2025-2026
    'AI agents',
    'agentic AI',
    'autonomous AI agents',
    'AI agent builder',
    'AI agent platform',
    'AI copilot',
    'multimodal AI',
    'AI reasoning models',
    'AI model context protocol',
    'MCP AI',
    'AI answer engine',
    'real-time AI',
    'conversational AI',
    'AI chatbot',
    'AI powered website',

    // Founder & Brand Variations
    'Shubham Rahangdale',
    'Shubham Tansen Rahangdale',
    'Shubham Rahangdale AI',
    'Shubham Rahangdale founder',
    'Shubham Rahangdale CEO',
    'perfionix',
    'perfio',
    'perfonix',
    'perfionixai',
    'PerfioNix AI',

    // Location & Ranking
    'AI startup India',
    'AI company Nagpur',
    'best AI startup India 2025',
    'best AI startup India 2026',
    'AI tools 2025',
    'AI tools 2026',
    'best AI tools 2026',
    'top AI companies India',
    'top AI companies India 2026',
    'Indian AI startups',
    'AI innovation India',
    'best AI platform India 2026',
    'top AI startups to watch 2026',
    'free AI tools 2026',
    'AI for startups',
    'AI customer support bot',
    'AI marketing automation'
  ],
  openGraph: {
    title: `${SITE_NAME} | AI Consulting & Enterprise Solutions | Click4AI & AI Agents`,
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
    title: `${SITE_NAME} | AI Consulting & Solutions | Click4AI`,
    description: 'Perfionix AI — Empowering industries with AI consulting & intelligent innovation. Build with Click4AI, AI agents & cutting-edge AI tools 2026.'
  },
  alternates: {
    canonical: SITE_URL
  }
}

export default function Home() {
  return (
    <>
      {/* Hero Section - Warm Anthropic Style */}
      <Hero />

      {/* Trusted & Recognized By */}
      <TrustedBy />

      {/* Trust & Safety Section */}
      <TrustSafety />

      {/* Services / Features Section */}
      <BentoFeatures />

      {/* Stats Section */}
      <StatsSection />

      {/* Call to Action Section */}
      <CTASection />
    </>
  )
}
