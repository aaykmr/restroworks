import { ContactContent } from '@/components/ContactContent'
import { getPageData } from '@/lib/payload'
import { Metadata } from 'next'
import { cookies } from 'next/headers'

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = cookies()
  const language = cookieStore.get('language')?.value || 'en'
  
  try {
    const pageData = await getPageData('contact', language)
    
    if (pageData?.meta) {
      return {
        title: pageData.meta.title || pageData.title || 'Contact Us - Restroworks',
        description: pageData.meta.description || 'Get in touch with our team. We\'d love to hear from you and help with your project.',
        openGraph: {
          title: pageData.meta.title || pageData.title || 'Contact Us - Restroworks',
          description: pageData.meta.description || 'Get in touch with our team. We\'d love to hear from you and help with your project.',
          images: pageData.meta.image?.url ? [{ url: pageData.meta.image.url }] : undefined,
        },
      }
    }
  } catch (error) {
    console.error('Error generating contact metadata:', error)
  }

  // Fallback metadata
  return {
    title: 'Contact Us - Restroworks',
    description: 'Get in touch with our team. We\'d love to hear from you and help with your project.',
  }
}

export default function ContactPage() {
  return <ContactContent />
}
