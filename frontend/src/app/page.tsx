import { HomeContent } from '@/components/HomeContent'
import { getPageData } from '@/lib/payload'
import { Metadata } from 'next'

export const dynamic = 'force-static'
export const revalidate = 3600 

export async function generateMetadata(): Promise<Metadata> {
  try {
    const pageData = await getPageData('home', 'en') 
    
    if (pageData?.meta) {
      return {
        title: pageData.meta.title || pageData.title || 'Restroworks - Modern CMS Solution',
        description: pageData.meta.description || 'A high-performance, SEO-optimized, multi-language website built with Next.js and PayloadCMS',
        openGraph: {
          title: pageData.meta.title || pageData.title || 'Restroworks - Modern CMS Solution',
          description: pageData.meta.description || 'A high-performance, SEO-optimized, multi-language website built with Next.js and PayloadCMS',
          images: pageData.meta.image?.url ? [{ url: pageData.meta.image.url }] : undefined,
        },
      }
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
  }

  
  return {
    title: 'Restroworks - Modern CMS Solution',
    description: 'A high-performance, SEO-optimized, multi-language website built with Next.js and PayloadCMS',
  }
}

export default function HomePage() {
  return <HomeContent />
}
