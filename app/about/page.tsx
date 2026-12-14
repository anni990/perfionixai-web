import type { Metadata } from 'next'
import CompanyOverview from '@/components/CompanyOverview'
import MissionVision from '@/components/MissionVision'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { buildPageMetadata } from '@/lib/siteConfig'

export const metadata: Metadata = buildPageMetadata({
  title: 'About Perfionix AI — AI Development & Solutions Company in Nagpur',
  description:
    'Learn about Perfionix AI, an artificial intelligence company in Nagpur, India founded by Shubham Rahangdale. We deliver machine learning, generative AI solutions, AI automation, and products like Laplacian, Click4AI, and DocNavigator.',
  path: '/about',
  keywords: [
    'about Perfionix AI',
    'PerfionixAI',
    'Perfionix Artificial Intelligence',
    'Perfionix AI Company',
    'Perfionix AI Technologies',
    'Perfionix AI Startup',
    'AI Startup in Nagpur',
    'Artificial Intelligence Company in India',
    'AI Solutions Company',
    'Best AI Company in Nagpur',
    'Best AI Company in Maharashtra',
    'Top AI Companies in Maharashtra',
    'Shubham Rahangdale',
    'Shubham Tansen Rahangdale',
  ],
})

export default function About() {
  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <CompanyOverview />
      <MissionVision />
    </div>
  )
}
