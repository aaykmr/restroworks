import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  
  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ]

  // Dynamic pages from CMS
  let dynamicPages: MetadataRoute.Sitemap = []
  
  try {
    // Fetch pages from your API
    const response = await fetch(`${baseUrl}/api/pages`, {
      next: { revalidate: 3600 } // Cache for 1 hour
    })
    
    if (response.ok) {
      const pages = await response.json()
      
      dynamicPages = pages.map((page: any) => ({
        url: `${baseUrl}/${page.slug}`,
        lastModified: new Date(page.updatedAt || page.createdAt),
        changeFrequency: 'weekly' as const,
        priority: page.slug === 'home' ? 1 : 0.7,
      }))
    }
  } catch (error) {
    console.error('Error fetching pages for sitemap:', error)
  }

  return [...staticPages, ...dynamicPages]
}
