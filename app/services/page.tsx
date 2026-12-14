import type { Metadata } from 'next'
import ServicesHero from '@/components/ServicesHero'
import ServicesList from '@/components/ServicesList'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { buildPageMetadata } from '@/lib/siteConfig'

export const metadata: Metadata = buildPageMetadata({
  title: 'AI Services — Machine Learning, Generative AI & Business Automation',
  description:
    'Explore Perfionix AI services in Nagpur, India: AI strategy and consulting, machine learning development services, generative AI solutions, NLP, computer vision, cloud AI infrastructure, and AI business automation.',
  path: '/services',
  keywords: [
    'AI Strategy and Consulting',
    'Machine Learning Development Services',
    'Generative AI Solutions',
    'AI Business Automation',
    'AI Development Company',
    'AI Solutions Company',
    'Perfionix AI Services',
    'Perfionix AI Consulting',
    'Perfionix AI Development',
    'Perfionix AI Automation',
    'Perfionix AI and ML',
    'AI Consulting Company in Nagpur',
    'AI Automation Company in Nagpur',
    'Machine Learning Company in Nagpur',
    'Generative AI Company in Nagpur',
    'AI Services Near Me',
  ],
})

export default function Services() {
  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />
      <ServicesHero />
      <ServicesList />
    </div>
  )
}
