import type { Metadata } from 'next'
import ContactHero from '@/components/ContactHero'
import ContactInfo from '@/components/ContactInfo'
import ContactForm from '@/components/ContactForm'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { CONTACT_EMAIL, CONTACT_PHONE, buildPageMetadata } from '@/lib/siteConfig'

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Perfionix AI — AI Consulting & Development in Nagpur',
  description: `Contact Perfionix AI in Nagpur, India for AI development, machine learning services, generative AI solutions, business automation, and AI & ML training. Email: ${CONTACT_EMAIL} | Phone: ${CONTACT_PHONE}.`,
  path: '/contact',
  keywords: [
    'contact Perfionix AI',
    'Perfionix AI Nagpur',
    'Perfionix Nagpur',
    'Perfionix AI India',
    'Perfionix AI Maharashtra',
    'Best AI Company in Nagpur',
    'AI Company in Nagpur',
    'AI Company Near Me',
    'Artificial Intelligence Company Near Me',
    'AI Strategy and Consulting',
    'AI and ML Training in Nagpur',
    'AI ML Internship in Nagpur',
    'Artificial Intelligence Company in India',
  ],
})

export default function Contact() {
  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />
      <ContactHero />
      <ContactInfo />
      <ContactForm />
    </div>
  )
}
