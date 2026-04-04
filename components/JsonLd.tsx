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
  SERVICES,
  FOUNDER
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
    founder: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: FOUNDER.name,
      jobTitle: FOUNDER.role,
      worksFor: {
        '@type': 'Organization',
        name: SITE_NAME
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: COMPANY_ADDRESS.locality,
        addressRegion: COMPANY_ADDRESS.region,
        addressCountry: COMPANY_ADDRESS.countryCode
      }
    },
    knowsAbout: SERVICES,
    alternateName: [
      'Perfionix AI',
      'PerfioNix AI',
      'Perfionix',
      'PerfioNix',
      'perfionixai',
      'Perfionix AI Technology',
      'Perfionix AI Solutions',
      'Makers of Click4AI'
    ]
  }

  const founderSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: FOUNDER.name,
    alternateName: [
      FOUNDER.fullName,
      'Shubham Tansen Rahangdale',
      'Shubham T Rahangdale',
      'Shubham Rahangdale AI',
      'Shubham Rahangdale Perfionix'
    ],
    jobTitle: FOUNDER.role,
    description: `${FOUNDER.name} (${FOUNDER.fullName}) is the Founder & CEO of ${SITE_NAME}, an AI consulting & technology company building next-generation AI products including Click4AI, Laplacian, DocNavigator, Covexis AI, Friday & RenewForecast.`,
    worksFor: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME
    },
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
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing',
      'AI Consulting',
      'Financial Technology',
      'Renewable Energy AI',
      'Voice AI',
      'Software Development',
      'AI Product Development',
      'AI Agents',
      'Generative AI',
      'Click4AI',
      'Startup Leadership',
      'Full Stack Development'
    ]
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }}
      />
    </>
  )
}

export default JsonLd
