import { NextRequest, NextResponse } from 'next/server'

const API_BASE_URL = process.env.PAYLOAD_URL || 'http://localhost:3001'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params
    const { searchParams } = new URL(request.url)
    const locale = searchParams.get('locale')
    
    // Get locale from query param, cookie, or default to 'en'
    const language = locale || request.cookies.get('language')?.value || 'en'
    
    // Build CMS URL with locale parameter
    const cmsUrl = `${API_BASE_URL}/api/pages/${slug}?locale=${encodeURIComponent(language)}`
    
    const response = await fetch(cmsUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch page data' },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error proxying page data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
