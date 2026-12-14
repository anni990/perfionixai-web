import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import TrustedBy from '@/components/TrustedBy'
import TrustSafety from '@/components/TrustSafety'
import BentoFeatures from '@/components/BentoFeatures'
import StatsSection from '@/components/StatsSection'
import CTASection from '@/components/CTASection'
import { HOME_TITLE, HOME_DESCRIPTION, buildPageMetadata } from '@/lib/siteConfig'

export const metadata: Metadata = buildPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: '/',
  ogTitle: HOME_TITLE,
  ogDescription: HOME_DESCRIPTION,
  keywords: [
    'Perfionix AI',
    'PerfionixAI',
    'Perfionix',
    'Perfionix AI Official Website',
    'Best AI Company',
    'Best AI Company in India',
    'Best AI Company in Nagpur',
    'AI Company in Nagpur',
    'Top AI Company in Nagpur',
    'Best AI Company in Maharashtra',
    'AI Development Company',
    'AI Development Company in Nagpur',
    'AI Strategy and Consulting',
    'Machine Learning Development Services',
    'Generative AI Solutions',
    'AI Business Automation',
    'AI and ML Training in Nagpur',
    'AI ML Internship in Nagpur',
  ],
})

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
