import type { Metadata } from 'next'
import IndustriesHero from '@/components/IndustriesHero'
import IndustrySections from '@/components/IndustrySections'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { buildPageMetadata } from '@/lib/siteConfig'

export const metadata: Metadata = buildPageMetadata({
  title: 'Industries We Serve — Enterprise AI Solutions Across Sectors',
  description:
    'Perfionix AI delivers industry-specific AI solutions across Healthcare, Finance & Banking, Agriculture, Manufacturing, Retail, Renewable Energy, Education, and Logistics in India.',
  path: '/industries',
  keywords: [
    'AI Solutions Company',
    'Artificial Intelligence Company in India',
    'AI for healthcare',
    'AI for finance',
    'AI for manufacturing',
    'AI Business Automation',
  ],
})

export default function Industries() {
  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' },
        ]}
      />
      <IndustriesHero />
      <IndustrySections />
    </div>
  )
}
