import type { Metadata } from 'next'

const DEFAULT_SITE_URL = 'https://www.perfionixai.com'

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!raw || /localhost|127\.0\.0\.1/i.test(raw)) {
    return DEFAULT_SITE_URL
  }
  return raw.replace(/\/+$/, '')
}

export const SITE_URL = resolveSiteUrl()
export const SITE_NAME = 'Perfionix AI'
export const HOME_TITLE = 'Perfionix AI | AI Development & Consulting Company in Nagpur'
export const HOME_DESCRIPTION =
  'Looking for the best AI company for your business? Perfionix AI offers AI development, machine learning, generative AI, business automation and AI consulting services.'
export const SITE_DESCRIPTION = HOME_DESCRIPTION
export const CONTACT_EMAIL = 'connect@perfionixai.com'
export const CONTACT_PHONE = '+91 6261330148'
export const SITE_LOGO = '/PerfioNix logo.png'
export const SITE_OG_IMAGE = '/PerfioNix logo.png'
export const TRAINING_URL = 'https://trainings.perfionixai.com/'

export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || ''
export const BING_SITE_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || ''

export const COMPANY_ADDRESS = {
  locality: 'Nagpur',
  region: 'Maharashtra',
  country: 'India',
  countryCode: 'IN',
}

// Founder Information
export const FOUNDER = {
  name: 'Shubham Rahangdale',
  fullName: 'Shubham Tansen Rahangdale',
  role: 'Founder & CEO',
  company: 'Perfionix AI',
  location: 'Nagpur, Maharashtra, India',
}

// Social Media Links
export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/company/perfionix-ai-solutions',
  instagram: 'https://www.instagram.com/perfionix_ai.io',
  twitter: 'https://x.com/PerfionixAI',
}

/** Case-insensitively deduplicates keyword lists while preserving first-seen casing and order. */
export function dedupeKeywords(keywords: string[]): string[] {
  const seen = new Set<string>()
  const result: string[] = []
  for (const raw of keywords) {
    const keyword = raw.trim()
    if (!keyword) continue
    const normalized = keyword.toLowerCase()
    if (!seen.has(normalized)) {
      seen.add(normalized)
      result.push(keyword)
    }
  }
  return result
}

// Focused SEO Keywords (primary, brand, local Nagpur/Maharashtra/India, services & training targets)
export const SEO_KEYWORDS = dedupeKeywords([
  // Primary & Ranking Targets
  'Perfionix AI',
  'PerfionixAI',
  'Perfionix',
  'Best AI Company',
  'Best AI Company in Nagpur',
  'AI Company in Nagpur',
  'Best AI Company in Maharashtra',
  'Best AI Company in India',
  'AI ML Internship in Nagpur',

  // Brand Permutations & Combinations
  'Perfionix Artificial Intelligence',
  'Perfionix AI Company',
  'Perfionix AI Technologies',
  'Perfionix AI Solutions',
  'Perfionix AI Services',
  'Perfionix AI Nagpur',
  'Perfionix Nagpur',
  'Perfionix AI India',
  'Perfionix AI Maharashtra',
  'Perfionix AI Official Website',
  'Perfionix AI Training',
  'Perfionix AI Internship',
  'Perfionix AI Training Program',
  'Perfionix AI Consulting',
  'Perfionix AI Development',
  'Perfionix AI Automation',
  'Perfionix AI and ML',
  'Perfionix AI Startup',

  // Location-Based SEO Keywords
  'Top AI Company in Nagpur',
  'Best Artificial Intelligence Company in Nagpur',
  'AI Development Company in Nagpur',
  'AI Solutions Company in Nagpur',
  'AI Startup in Nagpur',
  'AI Consulting Company in Nagpur',
  'AI Automation Company in Nagpur',
  'Machine Learning Company in Nagpur',
  'Generative AI Company in Nagpur',
  'Best AI Company Nagpur',
  'Best AI Companies Nagpur',
  'Top AI Companies in Maharashtra',
  'AI Technology Company in India',
  'Artificial Intelligence Company in India',
  'Artificial Intelligence Company Near Me',
  'AI Company Near Me',
  'AI Services Near Me',

  // Training & Internship Keywords
  'Best AI Internship in Nagpur',
  'Artificial Intelligence Internship in Nagpur',
  'Machine Learning Internship in Nagpur',
  'AI Training Program in Nagpur',
  'AI ML Training in Nagpur',
  'AI and ML Training in Nagpur',
  'Perfionix AI Internship Program',
  'Perfionix AI Student Training',
  'AI Training for Engineering Students',
  'Artificial Intelligence Training in Maharashtra',

  // Service & Product Keywords
  'AI Development Company',
  'AI Solutions Company',
  'AI Strategy and Consulting',
  'Machine Learning Development Services',
  'Generative AI Solutions',
  'AI Business Automation',
  'AI consulting Nagpur',
  'Enterprise AI solutions',
  'Predictive analytics',
  'Natural Language Processing',
  'Computer Vision',
  'Custom AI Development',
  'Click4AI',
  'Laplacian',
  'DocNavigator AI',
  'Friday AI Voice Assistant',
  'RenewForecast',
  'Shubham Rahangdale',
])

interface PageMetadataOptions {
  title: string
  description: string
  path: string
  keywords?: string[]
  ogTitle?: string
  ogDescription?: string
}

/** Builds standardized page metadata with canonical URL, Open Graph, and Twitter Card tags. */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogTitle,
  ogDescription,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  const canonicalUrl = `${SITE_URL}${normalizedPath}`
  const resolvedOgTitle = ogTitle ?? `${title} | ${SITE_NAME}`
  const resolvedOgDescription = ogDescription ?? description

  return {
    title: normalizedPath === '' ? { absolute: title } : title,
    description,
    keywords: dedupeKeywords([...SEO_KEYWORDS, ...keywords]),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      locale: 'en_IN',
      images: [
        {
          url: SITE_LOGO,
          width: 512,
          height: 512,
          alt: `${SITE_NAME} — AI Development & Consulting Company in Nagpur`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@PerfionixAI',
      creator: '@PerfionixAI',
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [
        {
          url: SITE_LOGO,
          alt: `${SITE_NAME} Logo`,
        },
      ],
    },
  }
}

// Product Information for SEO
export const PRODUCTS = [
  {
    name: 'Laplacian',
    description:
      'All-in-One AI Productivity Platform with Smart Chat, Document Intelligence, Data Visualization, Task Management, Notes & Reminders',
    url: 'https://laplacian.perfionixai.com/',
    category: 'Productivity Software',
  },
  {
    name: 'Click4AI',
    description:
      'All-in-One AI Productivity & Coding Platform with Smart Chat, AI Agents, Document Intelligence, Task Management, and AI Learning Tools by Perfionix AI',
    url: 'https://click4ai.perfionixai.com',
    category: 'Productivity Software',
  },
  {
    name: 'DocNavigator AI',
    description:
      'AI-powered documentation crawler and RAG system that transforms technical documentation into an intelligent knowledge base',
    url: 'https://docnavigator.perfionixai.com/',
    category: 'Documentation Software',
  },
  {
    name: 'Friday AI Voice Assistant',
    description:
      'Multilingual AI voice assistant with real-time speech recognition supporting Hindi, English, and regional languages',
    url: 'https://voicebot.perfionixai.com/',
    category: 'Voice Assistant',
  },
  {
    name: 'RenewForecast',
    description:
      'AI-powered renewable energy forecasting system for solar and wind power plants with real-time weather integration',
    url: 'http://renewforecast.perfionixai.com',
    category: 'Energy Software',
  },
]

// Services for SEO & Schema.org
export const SERVICES_CATALOG = [
  {
    name: 'AI Strategy and Consulting',
    description:
      'Strategic planning, AI readiness assessment, and enterprise implementation roadmaps tailored to business objectives.',
    serviceType: 'AI Strategy and Consulting',
  },
  {
    name: 'Machine Learning Development Services',
    description:
      'Custom machine learning pipelines, predictive analytics, and forecasting models deployed for production workloads.',
    serviceType: 'Machine Learning Development',
  },
  {
    name: 'Generative AI Solutions',
    description:
      'Enterprise LLM integration, RAG architectures, and intelligent content and knowledge systems.',
    serviceType: 'Generative AI Development',
  },
  {
    name: 'AI Business Automation',
    description:
      'End-to-end workflow orchestration and autonomous process automation reducing manual operational overhead.',
    serviceType: 'AI Business Automation',
  },
  {
    name: 'Natural Language Processing & Computer Vision',
    description:
      'Conversational AI assistants, document intelligence, and optical inspection systems for enterprise accuracy.',
    serviceType: 'NLP & Computer Vision',
  },
  {
    name: 'Cloud AI Infrastructure & Data Architecture',
    description:
      'Scalable MLOps pipelines, cloud infrastructure, and resilient data warehouses built for AI workloads.',
    serviceType: 'Cloud AI Infrastructure',
  },
  {
    name: 'AI and ML Training in Nagpur',
    description:
      'Hands-on artificial intelligence and machine learning training programs offered by Perfionix AI in Nagpur.',
    serviceType: 'AI and ML Training',
    url: TRAINING_URL,
  },
]

export const SERVICES = SERVICES_CATALOG.map((service) => service.name)

// Industries Served
export const INDUSTRIES = [
  'Healthcare',
  'Finance & Banking',
  'Agriculture',
  'Manufacturing',
  'Retail & E-commerce',
  'Energy & Utilities',
  'Education',
  'Logistics & Supply Chain',
]
