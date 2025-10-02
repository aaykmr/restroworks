'use client'

import { ContactForm } from '@/components/ContactForm'
import { useLanguage } from '@/contexts/LanguageContext'

export function ContactContent() {
  const { t } = useLanguage()

  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {t('contact.title')}
            </h1>
            <p className="text-xl text-gray-600">
              {t('contact.subtitle')}
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
