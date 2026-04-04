import type { Metadata } from 'next'
import ProductsHero from '@/components/ProductsHero'
import ProductsList from '@/components/ProductsList'
import { SITE_URL, SITE_NAME } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'AI Products by Perfionix AI — Click4AI, Laplacian, DocNavigator, Friday, RenewForecast, Covexis AI',
  description: 'Explore Perfionix AI innovative product suite: Click4AI all-in-one AI productivity & coding platform, Laplacian AI workspace, DocNavigator AI documentation assistant, Friday multilingual voice assistant, RenewForecast renewable energy prediction, and Covexis AI fintech companion. Best AI products 2026.',
  keywords: [
    'Click4AI',
    'Click4AI platform',
    'Click4AI AI tool',
    'Click4AI review',
    'Click4AI features',
    'Click4AI demo',
    'Click4AI free',
    'Click4AI for developers',
    'Click4AI for business',
    'Click4AI tutorial',
    'Click4AI alternatives',
    'Click4AI vs ChatGPT',
    'Click4AI productivity',
    'Click4AI coding',
    'what is Click4AI',
    'how to use Click4AI',
    'is Click4AI free',
    'Click4AI by Perfionix',
    'Laplacian',
    'Laplacian AI',
    'Laplacian AI platform',
    'AI productivity platform',
    'DocNavigator AI',
    'Friday AI voice assistant',
    'RenewForecast',
    'RenewForecast AI',
    'Covexis AI',
    'Covexis AI fintech',
    'AI document assistant',
    'AI voice bot Hindi',
    'renewable energy forecasting AI',
    'solar power prediction',
    'wind energy prediction',
    'RAG system',
    'AI knowledge base',
    'AI fintech',
    'financial technology AI',
    'Perfionix AI products',
    'perfionix',
    'perfio',
    'perfonix ai',
    'perfionixai',
    'Shubham Rahangdale',
    'Shubham Tansen Rahangdale',
    'AI SaaS products India',
    'AI coding practice platform',
    'AI learning platform India',
    'learn AI with Click4AI',
    'best AI voice bot',
    'best documentation AI tool',
    'best renewable energy AI',
    'best fintech AI tool',
    'best AI tools 2026',
    'best AI productivity tool 2026',
    'best AI coding tool 2026',
    'AI RAG chatbot',
    'how to use DocNavigator',
    'what is Covexis AI',
    'Friday AI voice assistant review',
    'RenewForecast solar prediction',
    'Hindi AI chatbot',
    'Indian AI voice assistant',
    'AI energy forecasting',
    'solar energy AI',
    'wind energy AI',
    'AI portfolio management',
    'AI stock analysis',
    'AI document search',
    'AI knowledge management',
    'custom AI solutions',
    'AI app development India',
    'AI agent builder',
    'AI agent platform',
    'autonomous AI agents',
    'free AI tools 2026',
    'top AI products India 2026'
  ],
  openGraph: {
    title: `AI Products by ${SITE_NAME} | Click4AI, Laplacian, DocNavigator, Friday, Covexis AI & More`,
    description: 'Discover Perfionix AI cutting-edge products: Click4AI for AI productivity & coding, Laplacian AI workspace, DocNavigator for documentation intelligence, Friday voice assistant, RenewForecast for energy prediction, and Covexis AI for fintech.',
    url: `${SITE_URL}/products`,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: `AI Products by ${SITE_NAME}`,
    description: 'Explore Click4AI, DocNavigator, Friday Voice Assistant, and RenewForecast - AI products designed to transform businesses.'
  },
  alternates: {
    canonical: `${SITE_URL}/products`
  }
}

export default function Products() {
  return (
    <div>
      <ProductsHero />
      <ProductsList />
    </div>
  )
}
