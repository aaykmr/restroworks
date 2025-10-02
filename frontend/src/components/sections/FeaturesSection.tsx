'use client'

import Image from 'next/image'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'

interface Feature {
  id: string
  title: string
  description: string
  icon?: {
    url: string
    alt: string
  }
  image?: {
    url: string
    alt: string
  }
  order: number
}

interface FeaturesSectionProps {
  features: Feature[]
}

export function FeaturesSection({ features }: FeaturesSectionProps) {
  const { t } = useLanguage()

  const sortedFeatures = features.sort((a, b) => a.order - b.order)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t('features.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('features.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedFeatures.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="space-y-6">
                {/* Icon or Image */}
                <div className="flex justify-center">
                  {feature.icon ? (
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                      <Image
                        src={feature.icon.url}
                        alt={feature.icon.alt}
                        width={32}
                        height={32}
                        className="text-primary-600"
                      />
                    </div>
                  ) : feature.image ? (
                    <div className="w-16 h-16 relative rounded-lg overflow-hidden">
                      <Image
                        src={feature.image.url}
                        alt={feature.image.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
