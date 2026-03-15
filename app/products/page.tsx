import type { Metadata } from 'next'
import ProductsHero from '@/components/ProductsHero'
import ProductsList from '@/components/ProductsList'
import { SITE_URL, SITE_NAME } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'AI Products - Laplacian, Click4AI, DocNavigator, Friday Voice Assistant, RenewForecast, Covexis AI',
  description: 'Explore Perfionix AI innovative product suite: Laplacian all-in-one AI productivity platform, Click4AI learning platform, DocNavigator AI documentation assistant, Friday multilingual voice assistant, RenewForecast renewable energy prediction system, and Covexis AI financial technology companion.',
  keywords: [
    'Laplacian',
    'Laplacian AI',
    'AI productivity platform',
    'Click4AI',
    'DocNavigator AI',
    'Friday AI voice assistant',
    'RenewForecast',
    'Covexis AI',
    'AI productivity platform',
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
    'AI SaaS products India',
    'AI coding practice platform',
    'AI learning platform India',
    'learn AI with Click4AI',
    'best AI voice bot',
    'best documentation AI tool',
    'best renewable energy AI',
    'best fintech AI tool',
    'AI RAG chatbot',
    'how to use Click4AI',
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
    'AI app development India'
  ],
  openGraph: {
    title: `AI Products by ${SITE_NAME} | Laplacian, Click4AI, DocNavigator, Friday, Covexis AI & More`,
    description: 'Discover our cutting-edge AI products: Laplacian for AI productivity, Click4AI for learning, DocNavigator for documentation intelligence, Friday voice assistant, RenewForecast for energy prediction, and Covexis AI for financial technology.',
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
