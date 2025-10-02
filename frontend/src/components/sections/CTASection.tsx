'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'

interface CTASectionProps {
  data: {
    title: string
    description?: string
    primaryCtaText: string
    primaryCtaLink: string
    secondaryCtaText?: string
    secondaryCtaLink?: string
    backgroundImage?: {
      url: string
      alt: string
    }
    backgroundColor?: string
  }
}

export function CTASection({ data }: CTASectionProps) {
  const { t } = useLanguage()

  return (
    <section 
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: data.backgroundColor || '#3B82F6' }}
    >
      {/* Background Image */}
      {data.backgroundImage && (
        <div className="absolute inset-0 z-0">
          <Image
            src={data.backgroundImage.url}
            alt={data.backgroundImage.alt}
            fill
            className="object-cover opacity-20"
          />
        </div>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40 z-10"></div>

      <div className="container-custom relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-white max-w-4xl mx-auto"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            {data.title || t('cta.title')}
          </h2>
          
          {data.description && (
            <p className="text-xl mb-8 text-white/90">
              {data.description}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href={data.primaryCtaLink} 
              className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
            >
              {data.primaryCtaText || t('cta.primary')}
            </Link>
            
            {data.secondaryCtaText && data.secondaryCtaLink && (
              <Link 
                href={data.secondaryCtaLink} 
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
              >
                {data.secondaryCtaText}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
