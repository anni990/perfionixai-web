import type { Metadata } from 'next'
import ProductsHero from '@/components/ProductsHero'
import ProductsList from '@/components/ProductsList'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { buildPageMetadata } from '@/lib/siteConfig'

export const metadata: Metadata = buildPageMetadata({
  title: 'AI Products — Laplacian, Click4AI, DocNavigator, Friday & RenewForecast',
  description:
    'Discover AI products built by Perfionix AI in Nagpur, India: Laplacian AI workspace, Click4AI coding & productivity platform, DocNavigator AI, Friday multilingual voice assistant, and RenewForecast.',
  path: '/products',
  keywords: [
    'Perfionix AI products',
    'Laplacian',
    'Click4AI',
    'DocNavigator AI',
    'Friday AI Voice Assistant',
    'RenewForecast',
    'Generative AI Solutions',
  ],
})

export default function Products() {
  return (
    <div>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ]}
      />
      <ProductsHero />
      <ProductsList />
    </div>
  )
}
