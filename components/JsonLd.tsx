'use client'

import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_LOGO,
  SOCIAL_LINKS,
  COMPANY_ADDRESS,
  PRODUCTS,
  SERVICES
} from '@/lib/siteConfig'

const JsonLd = () => {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    logo: {
      '@type': 'ImageObject',
      url: SITE_URL + SITE_LOGO,
      width: 512,
      height: 512
    },
    image: SITE_URL + SITE_LOGO,
    address: {
      '@type': 'PostalAddress',
      addressLocality: COMPANY_ADDRESS.locality,
      addressRegion: COMPANY_ADDRESS.region,
      addressCountry: COMPANY_ADDRESS.countryCode
    },
    sameAs: [
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.instagram,
      SOCIAL_LINKS.twitter
    ],
    foundingDate: '2024',
    foundingLocation: {
      '@type': 'Place',
      name: 'Nagpur, Maharashtra, India'
    },
    knowsAbout: SERVICES
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: {
      '@id': `${SITE_URL}/#organization`
    },
    inLanguage: 'en-US'
  }

  const productsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Perfionix AI Products',
    description: 'AI-powered software products by Perfionix AI',
    itemListElement: PRODUCTS.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: product.name,
        description: product.description,
        url: product.url,
        applicationCategory: product.category,
        operatingSystem: 'Web Browser',
        creator: {
          '@type': 'Organization',
          name: SITE_NAME
        }
      }
    }))
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsSchema) }}
      />
    </>
  )
}

export default JsonLd
