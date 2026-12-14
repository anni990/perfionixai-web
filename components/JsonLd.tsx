import {
  SITE_URL,
  SITE_NAME,
  HOME_DESCRIPTION,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_LOGO,
  SOCIAL_LINKS,
  COMPANY_ADDRESS,
  PRODUCTS,
  SERVICES,
  SERVICES_CATALOG,
  FOUNDER,
} from '@/lib/siteConfig'

/** Server-rendered Schema.org JSON-LD graphs for Organization, LocalBusiness, WebSite, Service, Products, and Founder. */
const JsonLd = () => {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    url: SITE_URL,
    name: SITE_NAME,
    description: HOME_DESCRIPTION,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${SITE_LOGO}`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}${SITE_LOGO}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: COMPANY_ADDRESS.locality,
      addressRegion: COMPANY_ADDRESS.region,
      addressCountry: COMPANY_ADDRESS.countryCode,
    },
    sameAs: [
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.instagram,
      SOCIAL_LINKS.twitter,
    ],
    foundingDate: '2025',
    foundingLocation: {
      '@type': 'Place',
      name: 'Nagpur, Maharashtra, India',
    },
    areaServed: [
      { '@type': 'City', name: 'Nagpur' },
      { '@type': 'AdministrativeArea', name: 'Maharashtra' },
      { '@type': 'Country', name: 'India' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    founder: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: FOUNDER.name,
      jobTitle: FOUNDER.role,
    },
    knowsAbout: SERVICES,
    alternateName: [
      'Perfionix AI',
      'PerfionixAI',
      'Perfionix',
      'PerfioNix AI',
      'perfionixai',
      'Perfionix Artificial Intelligence',
      'Perfionix AI Technologies',
      'Perfionix AI Solutions',
    ],
  }

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}${SITE_LOGO}`,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    address: {
      '@type': 'PostalAddress',
      addressLocality: COMPANY_ADDRESS.locality,
      addressRegion: COMPANY_ADDRESS.region,
      addressCountry: COMPANY_ADDRESS.countryCode,
    },
    areaServed: [
      { '@type': 'City', name: 'Nagpur' },
      { '@type': 'AdministrativeArea', name: 'Maharashtra' },
      { '@type': 'Country', name: 'India' },
    ],
    sameAs: [
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.instagram,
      SOCIAL_LINKS.twitter,
    ],
    parentOrganization: {
      '@id': `${SITE_URL}/#organization`,
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: ['PerfionixAI', 'Perfionix', 'Perfionix AI Official Website'],
    description: HOME_DESCRIPTION,
    keywords: 'Perfionix AI, AI Development Company in Nagpur, Machine Learning Development Services, Generative AI Solutions, AI Business Automation, AI and ML Training in Nagpur',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-IN',
  }

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}/services#services-list`,
    name: 'Perfionix AI Services',
    description: 'AI development, machine learning, generative AI, business automation, and AI consulting services in Nagpur, India.',
    itemListElement: SERVICES_CATALOG.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: service.name,
        description: service.description,
        serviceType: service.serviceType,
        url: service.url ?? `${SITE_URL}/services`,
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
        areaServed: [
          { '@type': 'City', name: 'Nagpur' },
          { '@type': 'Country', name: 'India' },
        ],
      },
    })),
  }

  const founderSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: FOUNDER.name,
    alternateName: [FOUNDER.fullName],
    jobTitle: FOUNDER.role,
    description: `${FOUNDER.name} (${FOUNDER.fullName}) is the Founder & CEO of ${SITE_NAME}, an AI development and consulting company in Nagpur, India.`,
    worksFor: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: COMPANY_ADDRESS.locality,
      addressRegion: COMPANY_ADDRESS.region,
      addressCountry: COMPANY_ADDRESS.countryCode,
    },
    sameAs: [
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.instagram,
      SOCIAL_LINKS.twitter,
    ],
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
          '@id': `${SITE_URL}/#organization`,
        },
      },
    })),
  }

  const schemas = [
    organizationSchema,
    localBusinessSchema,
    websiteSchema,
    servicesSchema,
    productsSchema,
    founderSchema,
  ]

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  )
}

export default JsonLd
