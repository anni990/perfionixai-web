import type { Metadata } from 'next'
import TeamHero from '@/components/TeamHero'
import TeamMembers from '@/components/TeamMembers'
import TeamMessage from '@/components/TeamMessage'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'Meet Perfionix AI Team — Leadership & AI Experts Behind Click4AI',
  description: 'Get to know the Perfionix AI leadership and cross-functional experts driving AI innovation. The team behind Click4AI, Laplacian, DocNavigator, Friday & more AI products.',
  keywords: [
    'Perfionix AI team',
    'Perfionix AI leadership',
    'Shubham Rahangdale',
    'Shubham Tansen Rahangdale',
    'Shubham T Rahangdale',
    'Shubham Rahangdale founder',
    'Shubham Rahangdale CEO',
    'Shubham Rahangdale Perfionix AI',
    'who is Shubham Rahangdale',
    'Shubham Rahangdale biography',
    'Shubham Rahangdale AI engineer',
    'Click4AI team',
    'AI engineers India',
    'AI researchers India',
    'AI team Nagpur',
    'Perfionix AI careers',
    'AI companies hiring India',
    'perfionix',
    'perfionixai',
    'AI startup team India',
    'best AI engineers India'
  ],
  openGraph: {
    title: 'Perfionix AI Team | AI Strategists, Engineers & Researchers Behind Click4AI',
    description: 'Perfionix AI team of strategists, engineers, and researchers — the minds behind Click4AI and enterprise AI solutions.',
    url: `${SITE_URL}/team`
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Perfionix AI Team | AI Experts Behind Click4AI',
    description: 'Meet the team driving AI innovation at Perfionix AI — creators of Click4AI, Laplacian, DocNavigator & more.'
  },
  alternates: {
    canonical: `${SITE_URL}/team`
  }
}

export default function Team() {
  return (
    <div>
      <TeamHero />
      <TeamMembers />
      <TeamMessage />
    </div>
  )
}
