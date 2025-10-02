'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'

interface HeroSectionProps {
  data: {
    title: string
    subtitle?: string
    description?: string
    image: {
      url: string
      alt: string
    }
    ctaText?: string
    ctaLink?: string
    secondaryCtaText?: string
    secondaryCtaLink?: string
  }
}

export function HeroSection({ data }: HeroSectionProps) {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-50 to-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {t('hero.title')}
              </h1>
              {data.subtitle && (
                <p className="text-2xl text-primary-600 font-semibold">
                  {data.subtitle}
                </p>
              )}
              <p className="text-xl text-gray-600 leading-relaxed">
                {data.description || t('hero.description')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {data.ctaText && data.ctaLink && (
                <Link href={data.ctaLink} className="btn-primary text-center">
                  {data.ctaText}
                </Link>
              )}
              {data.secondaryCtaText && data.secondaryCtaLink && (
                <Link href={data.secondaryCtaLink} className="btn-secondary text-center">
                  {data.secondaryCtaText}
                </Link>
              )}
              {!data.ctaText && (
                <Link href="/contact" className="btn-primary text-center">
                  {t('hero.cta.primary')}
                </Link>
              )}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={data.image?.url || '/placeholder-hero.jpg'}
                alt={data.image?.alt || 'Hero image'}
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-200 rounded-full opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-100 rounded-full opacity-30"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
