import type { Metadata } from 'next'
import CompanyOverview from '@/components/CompanyOverview'
import MissionVision from '@/components/MissionVision'
import { SITE_URL, SITE_NAME } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'About Perfionix AI — AI Consulting & Innovation Company | Makers of Click4AI',
  description: 'Learn about Perfionix AI — a leading AI consulting company empowering industries with intelligent innovation. Makers of Click4AI, Laplacian, DocNavigator, Friday & more. Founded by Shubham Rahangdale (Shubham Tansen Rahangdale). Discover our mission, vision & values.',
  keywords: [
    'about Perfionix AI',
    'AI consulting company',
    'AI company India',
    'artificial intelligence company',
    'AI innovation',
    'machine learning company',
    'digital transformation company',
    'Click4AI',
    'Click4AI by Perfionix AI',
    'makers of Click4AI',
    'Shubham Rahangdale',
    'Shubham Tansen Rahangdale',
    'Shubham T Rahangdale',
    'Shubham Rahangdale AI',
    'Shubham Rahangdale Perfionix',
    'Shubham Rahangdale Click4AI',
    'Shubham Rahangdale tech entrepreneur',
    'Shubham Rahangdale portfolio',
    'who is Shubham Rahangdale',
    'Shubham Rahangdale biography',
    'founder of Perfionix AI',
    'CEO Perfionix AI',
    'who founded Perfionix AI',
    'Perfionix AI founder',
    'what is Perfionix AI',
    'is Perfionix AI legit',
    'Perfionix AI review',
    'perfionix',
    'perfio',
    'perfonix',
    'perfionixai',
    'PerfioNix AI',
    'AI startup Nagpur',
    'AI company Nagpur',
    'tech startup Nagpur',
    'AI-first company India',
    'AI native company',
    'best AI company in Nagpur',
    'top AI startup Maharashtra',
    'Indian AI startups',
    'top AI startups to watch 2026',
    'AI companies in Maharashtra',
    'AI companies in central India',
    'Shubham Rahangdale entrepreneur',
    'Shubham Rahangdale developer',
    'Shubham Rahangdale software engineer',
    'Shubham Rahangdale full stack developer',
    'Shubham Rahangdale machine learning',
    'Shubham Rahangdale Nagpur',
    'Shubham Rahangdale India',
    'Shubham Rahangdale AI engineer',
    'Shubham Rahangdale LinkedIn',
    'best AI startup India 2026'
  ],
  openGraph: {
    title: `About ${SITE_NAME} | AI Consulting & Innovation Leaders`,
    description: 'Discover how Perfionix AI empowers industries with cutting-edge artificial intelligence solutions. Learn about our mission to drive intelligent innovation globally.',
    url: `${SITE_URL}/about`,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: `About ${SITE_NAME} | AI Consulting & Innovation Leaders`,
    description: 'Discover how Perfionix AI empowers industries with cutting-edge artificial intelligence solutions.'
  },
  alternates: {
    canonical: `${SITE_URL}/about`
  }
}

export default function About() {
  return (
    <div>
      <CompanyOverview />
      <MissionVision />
    </div>
  )
}
