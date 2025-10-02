// PayloadCMS API integration
const API_BASE_URL = process.env.PAYLOAD_URL || 'http://localhost:3001'

// When running on the server, Next.js fetch requires absolute URLs for internal routes
function getInternalApiBase(): string {
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  }
  return ''
}

export async function getPageData(slug: string, locale?: string) {
  try {
    // Use internal Next.js route to support cookies and locale proxy
    const base = getInternalApiBase()
    const url = `${base}/api/pages/${slug}${locale ? `?locale=${encodeURIComponent(locale)}` : ''}`
    const response = await fetch(url, { next: { revalidate: 60 } })
    if (!response.ok) {
      throw new Error(`Failed to fetch page: ${response.statusText}`)
    }
    return await response.json()
  } catch (error) {
    console.error('Error fetching page data:', error)
    return null
  }
}

export async function getHeroData(locale?: string) {
  try {
    const pageData = await getPageData('home', locale)
    return pageData?.content?.[0]?.hero || null
  } catch (error) {
    console.error('Error fetching hero data:', error)
    return null
  }
}

export async function getFeaturesData(locale?: string) {
  try {
    const pageData = await getPageData('home', locale)
    return pageData?.content?.[0]?.features || []
  } catch (error) {
    console.error('Error fetching features data:', error)
    return []
  }
}

export async function getTestimonialsData(locale?: string) {
  try {
    const pageData = await getPageData('home', locale)
    return pageData?.content?.[0]?.testimonials || []
  } catch (error) {
    console.error('Error fetching testimonials data:', error)
    return []
  }
}

export async function getCTAData(locale?: string) {
  try {
    const pageData = await getPageData('home', locale)
    return pageData?.content?.[0]?.cta || null
  } catch (error) {
    console.error('Error fetching CTA data:', error)
    return null
  }
}
