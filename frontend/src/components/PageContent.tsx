'use client'

import { useEffect, useState } from 'react'
import { HeroSection } from '@/components/sections/HeroSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { CTASection } from '@/components/sections/CTASection'
import { useLanguage } from '@/contexts/LanguageContext'
import { getPageData } from '@/lib/payload'

interface PageData {
  title?: string
  meta?: {
    title?: string
    description?: string
    image?: {
      url?: string
    }
  }
  content?: Array<{
    hero?: any
    features?: any[]
    testimonials?: any[]
    cta?: any
  }>
}

interface PageContentProps {
  slug: string
}

export function PageContent({ slug }: PageContentProps) {
  const { language } = useLanguage()
  const [pageData, setPageData] = useState<PageData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await getPageData(slug, language)
        setPageData(data)
      } catch (err) {
        console.error('Error fetching page data:', err)
        setError('Failed to load content')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [slug, language])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Loading...</h1>
          <p className="text-gray-600">Fetching content from PayloadCMS...</p>
        </div>
      </div>
    )
  }

  if (error || !pageData?.content?.[0]) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Error</h1>
          <p className="text-gray-600">{error || 'No content found'}</p>
        </div>
      </div>
    )
  }

  const content = pageData.content[0]

  return (
    <div className="min-h-screen">
      {content.hero && (
        <HeroSection data={{
          ...content.hero,
          image: {
            url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
            alt: 'Modern web development'
          }
        }} />
      )}
      {content.features && content.features.length > 0 && (
        <FeaturesSection features={content.features} />
      )}
      {content.testimonials && content.testimonials.length > 0 && (
        <TestimonialsSection testimonials={content.testimonials} />
      )}
      {content.cta && (
        <CTASection data={content.cta} />
      )}
    </div>
  )
}
