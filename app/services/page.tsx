import type { Metadata } from 'next'
import ServicesHero from '@/components/ServicesHero'
import ServicesList from '@/components/ServicesList'
import { SITE_URL, SITE_NAME } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'AI Services & Consulting — Machine Learning, NLP, Computer Vision, Generative AI, AI Agents',
  description: 'Discover Perfionix AI consulting services including AI automation, predictive analytics, NLP, computer vision, generative AI integration, AI agents, RAG systems, and LLM implementation. Powering products like Click4AI. Best AI services India 2026.',
  keywords: [
    'AI services',
    'AI consulting',
    'AI consulting services',
    'machine learning services',
    'AI automation',
    'predictive analytics',
    'natural language processing',
    'computer vision services',
    'generative AI integration',
    'LLM implementation',
    'RAG systems development',
    'enterprise AI services',
    'custom AI development',
    'Perfionix AI services',
    'Click4AI',
    'Click4AI by Perfionix AI',
    'perfionix',
    'perfio',
    'perfonix ai',
    'perfionixai',
    'Shubham Rahangdale',
    'Shubham Tansen Rahangdale',
    'AI copilot development',
    'agentic AI development',
    'AI agents development',
    'AI agent builder',
    'autonomous AI agents',
    'agentic workflows',
    'AI orchestration',
    'AI API development',
    'multimodal AI integration',
    'conversational AI development',
    'AI chatbot development',
    'voice AI development',
    'AI workflow automation',
    'AI product development India',
    'AI app development India',
    'no-code AI solutions',
    'AI consulting Nagpur',
    'AI services Maharashtra',
    'foundation models integration',
    'AI infrastructure setup',
    'responsible AI consulting',
    'AI fine-tuning services',
    'custom LLM training',
    'AI MLOps',
    'AI model deployment',
    'AI microservices',
    'enterprise chatbot builder',
    'AI customer support bot',
    'AI sales assistant',
    'AI data pipeline',
    'best AI services India 2026',
    'AI consulting company India 2026'
  ],
  openGraph: {
    title: `AI Services by ${SITE_NAME} | Enterprise AI & Automation Experts`,
    description: 'From AI automation to generative AI integration, explore Perfionix AI services designed to accelerate digital transformation.',
    url: `${SITE_URL}/services`,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: `AI Services | ${SITE_NAME}`,
    description: 'AI automation, predictive analytics, NLP, computer vision, and generative AI integration for enterprises.'
  },
  alternates: {
    canonical: `${SITE_URL}/services`
  }
}

export default function Services() {
  return (
    <div>
      <ServicesHero />
      <ServicesList />
    </div>
  )
}
