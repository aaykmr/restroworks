import { PageContent } from '@/components/PageContent'
import { getPageData } from '@/lib/payload'
import { Metadata } from 'next'

interface PageParams {
  params: { slug: string }
}

// Static generation configuration
export const dynamic = 'force-static'
export const revalidate = 3600 // Revalidate every hour

export async function generateStaticParams() {
  // Generate static params for known pages
  return [
    { slug: 'home' },
    { slug: 'contact' },
    // Add more known pages as needed
  ]
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  try {
    // For static generation, fetch data at build time with default language
    const pageData = await getPageData(params.slug, 'en')
    if (pageData?.meta) {
      return {
        title: pageData.meta.title || pageData.title,
        description: pageData.meta.description,
        openGraph: {
          title: pageData.meta.title || pageData.title,
          description: pageData.meta.description,
          images: pageData.meta.image?.url ? [{ url: pageData.meta.image.url }] : undefined,
        },
      }
    }
  } catch (error) {
    console.error('Error generating metadata for slug', params.slug, error)
  }

  return {
    title: 'Restroworks',
    description: 'Powered by PayloadCMS'
  }
}

export default function Page({ params }: PageParams) {
  return <PageContent slug={params.slug} />
}
