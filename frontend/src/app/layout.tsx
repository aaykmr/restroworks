import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { LanguageProvider } from '@/contexts/LanguageContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  title: 'Restroworks - Modern CMS Solution',
  description: 'A high-performance, SEO-optimized, multi-language website built with Next.js and PayloadCMS',
  keywords: ['CMS', 'Next.js', 'PayloadCMS', 'SEO', 'Multi-language'],
  authors: [{ name: 'Restroworks' }],
  openGraph: {
    title: 'Restroworks - Modern CMS Solution',
    description: 'A high-performance, SEO-optimized, multi-language website built with Next.js and PayloadCMS',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Restroworks - Modern CMS Solution',
    description: 'A high-performance, SEO-optimized, multi-language website built with Next.js and PayloadCMS',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  )
}
