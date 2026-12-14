import type { Metadata } from 'next'
import TeamHero from '@/components/TeamHero'
import TeamMembers from '@/components/TeamMembers'
import TeamMessage from '@/components/TeamMessage'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { buildPageMetadata } from '@/lib/siteConfig'

export const metadata: Metadata = buildPageMetadata({
  title: 'Leadership & Core Team — Perfionix AI Nagpur',
  description:
    'Meet the Perfionix AI leadership team in Nagpur, India: Shubham Rahangdale (Founder & CEO), Aniket Kumar Mishra (COO & Fullstack AI Developer), and Malay Jain (CTO & Innovative Researcher).',
  path: '/team',
  keywords: [
    'Perfionix AI team',
    'Shubham Rahangdale',
    'Aniket Kumar Mishra',
    'Malay Jain',
    'AI Development Company',
    'Best AI Company in Nagpur',
  ],
})

export default function Team() {
  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Team', path: '/team' },
        ]}
      />
      <TeamHero />
      <TeamMembers />
      <TeamMessage />
    </div>
  )
}
