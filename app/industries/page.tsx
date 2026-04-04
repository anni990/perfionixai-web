import type { Metadata } from 'next'
import IndustriesHero from '@/components/IndustriesHero'
import IndustrySections from '@/components/IndustrySections'
import { SITE_URL, SITE_NAME } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'Industries We Serve — AI Consulting & Solutions for Every Sector | Perfionix AI',
  description: 'Perfionix AI delivers tailored AI consulting & intelligent solutions across Healthcare, Finance, Agriculture, Manufacturing, Retail, Energy, and more. Products like Click4AI, Covexis AI & RenewForecast serve industry-specific needs. Best AI for industries 2026.',
  keywords: [
    'AI for healthcare',
    'AI for finance',
    'AI for agriculture',
    'AI for manufacturing',
    'AI for retail',
    'AI for energy',
    'AI for education',
    'AI for logistics',
    'AI for real estate',
    'AI for legal',
    'AI for HR',
    'industry-specific AI solutions',
    'enterprise AI by industry',
    'AI digital transformation industries',
    'AI consulting for industries',
    'Perfionix AI industries',
    'Click4AI',
    'Click4AI by Perfionix AI',
    'Covexis AI fintech',
    'RenewForecast AI',
    'perfionix',
    'perfio',
    'perfonix ai',
    'perfionixai',
    'Shubham Rahangdale',
    'Shubham Tansen Rahangdale',
    'AI in renewable energy',
    'AI fintech India',
    'AI healthcare India',
    'AI agriculture India',
    'AI manufacturing India',
    'AI logistics India',
    'AI retail India',
    'AI for supply chain',
    'AI for supply chain optimization',
    'AI for banking',
    'AI for insurance',
    'AI for pharma',
    'AI solutions by industry India',
    'sector-specific AI',
    'vertical AI solutions',
    'AI for small business',
    'AI for startups',
    'AI customer service',
    'AI sales assistant',
    'best AI for industries 2026',
    'AI industry solutions India 2026'
  ],
  openGraph: {
    title: `Industries We Serve | ${SITE_NAME}`,
    description: 'Explore how Perfionix AI transforms industries with tailored AI solutions for Healthcare, Finance, Agriculture, Manufacturing, Retail, and Energy sectors.',
    url: `${SITE_URL}/industries`,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: `Industries We Serve | ${SITE_NAME}`,
    description: 'Explore how Perfionix AI transforms industries with tailored AI solutions across multiple sectors.'
  },
  alternates: {
    canonical: `${SITE_URL}/industries`
  }
}

export default function Industries() {
  return (
    <div>
      <IndustriesHero />
      <IndustrySections />
    </div>
  )
}
