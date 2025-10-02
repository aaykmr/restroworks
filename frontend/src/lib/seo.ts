import { Metadata } from 'next'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  siteName?: string
}

export function generateSEOMetadata({
  title = 'Restroworks - Modern CMS Solution',
  description = 'A high-performance, SEO-optimized, multi-language website built with Next.js and PayloadCMS',
  keywords = ['CMS', 'Next.js', 'PayloadCMS', 'SEO', 'Multi-language', 'Web Development'],
  image = '/og-image.jpg',
  url,
  type = 'website',
  publishedTime,
  modifiedTime,
  author = 'Restroworks',
  siteName = 'Restroworks'
}: SEOProps = {}): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  const fullUrl = url ? `${baseUrl}${url}` : baseUrl
  const fullImageUrl = image.startsWith('http') ? image : `${baseUrl}${image}`

  return {
    title,
    description,
    keywords: keywords.join(', '),
    authors: [{ name: author }],
    creator: author,
    publisher: siteName,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      type,
      locale: 'en_US',
      url: fullUrl,
      title,
      description,
      siteName,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      publishedTime,
      modifiedTime,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [fullImageUrl],
      creator: '@restroworks',
      site: '@restroworks',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      yandex: process.env.YANDEX_VERIFICATION,
      yahoo: process.env.YAHOO_VERIFICATION,
    },
  }
}

// Structured data for JSON-LD
export function generateStructuredData({
  title,
  description,
  url,
  image,
  type = 'WebSite',
  author,
  publishedTime,
  modifiedTime,
}: {
  title?: string
  description?: string
  url?: string
  image?: string
  type?: 'WebSite' | 'Article' | 'Organization'
  author?: string
  publishedTime?: string
  modifiedTime?: string
}) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  const fullUrl = url ? `${baseUrl}${url}` : baseUrl
  const fullImageUrl = image ? (image.startsWith('http') ? image : `${baseUrl}${image}`) : `${baseUrl}/og-image.jpg`

  const baseStructuredData = {
    '@context': 'https://schema.org',
    '@type': type,
    name: title || 'Restroworks',
    description: description || 'A high-performance, SEO-optimized, multi-language website built with Next.js and PayloadCMS',
    url: fullUrl,
    image: fullImageUrl,
    logo: `${baseUrl}/logo.png`,
    sameAs: [
      'https://twitter.com/restroworks',
      'https://linkedin.com/company/restroworks',
      'https://github.com/restroworks',
    ],
  }

  if (type === 'Article' && author) {
    return {
      ...baseStructuredData,
      author: {
        '@type': 'Person',
        name: author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Restroworks',
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/logo.png`,
        },
      },
      datePublished: publishedTime,
      dateModified: modifiedTime || publishedTime,
    }
  }

  if (type === 'Organization') {
    return {
      ...baseStructuredData,
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'US',
        addressLocality: 'San Francisco',
        addressRegion: 'CA',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-555-0123',
        contactType: 'customer service',
        email: 'contact@restroworks.com',
      },
    }
  }

  return baseStructuredData
}
