'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { t, language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en')
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary-600">
            Restroworks
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition-colors">
              {t('nav.home')}
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-primary-600 transition-colors">
              {t('nav.contact')}
            </Link>
            
            {/* Language Switcher */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors"
              >
                <span className="text-sm font-medium">{language === 'en' ? '🇺🇸' : '🇮🇳'}</span>
                <span className="text-sm">{language === 'en' ? 'EN' : 'HI'}</span>
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100"
          >
            {isOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-primary-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.home')}
              </Link>
              <Link 
                href="/contact" 
                className="text-gray-700 hover:text-primary-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.contact')}
              </Link>
              
              {/* Mobile Language Switcher */}
              <button
                onClick={() => {
                  toggleLanguage()
                  setIsOpen(false)
                }}
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors text-left"
              >
                <span className="text-sm font-medium">{language === 'en' ? '🇺🇸' : '🇮🇳'}</span>
                <span className="text-sm">{language === 'en' ? 'English' : 'हिंदी'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
