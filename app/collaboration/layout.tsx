import type { Metadata } from 'next'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { CONTACT_EMAIL, buildPageMetadata } from '@/lib/siteConfig'

export const metadata: Metadata = buildPageMetadata({
  title: 'Collaborate With Perfionix AI — Strategic AI Partnerships',
  description: `Partner with Perfionix AI in Nagpur, India for AI development, enterprise integration, research collaborations, and AI & ML training programs. Reach us at ${CONTACT_EMAIL}.`,
  path: '/collaboration',
  keywords: [
    'AI partnership',
    'AI collaboration',
    'AI Development Company',
    'AI Strategy and Consulting',
    'AI and ML Training in Nagpur',
    'Perfionix AI Training',
    'Perfionix AI Internship',
    'Perfionix AI Training Program',
    'Perfionix AI Internship Program',
    'Perfionix AI Student Training',
    'Best AI Internship in Nagpur',
    'AI ML Internship in Nagpur',
    'Artificial Intelligence Internship in Nagpur',
    'Machine Learning Internship in Nagpur',
    'AI Training Program in Nagpur',
    'AI ML Training in Nagpur',
    'AI Training for Engineering Students',
    'Artificial Intelligence Training in Maharashtra',
  ],
})

export default function CollaborationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Collaborate', path: '/collaboration' },
        ]}
      />
      {children}
    </>
  )
}
