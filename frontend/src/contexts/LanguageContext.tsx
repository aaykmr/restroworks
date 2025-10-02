'use client'

import { createContext, useContext, useState, useEffect } from 'react'

type Language = 'en' | 'hi'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.contact': 'Contact',
    'nav.features': 'Features',
    'nav.language': 'Language',
    'hero.title': 'Welcome to Restroworks',
    'hero.subtitle': 'Modern CMS Solutions',
    'hero.description': 'Build powerful, scalable websites with our cutting-edge technology stack.',
    'hero.cta.primary': 'Get Started',
    'hero.cta.secondary': 'Learn More',
    'features.title': 'Why Choose Us',
    'features.subtitle': 'Powerful features for modern web development',
    'testimonials.title': 'What Our Clients Say',
    'testimonials.subtitle': 'Trusted by developers worldwide',
    'cta.title': 'Ready to Get Started?',
    'cta.description': 'Join thousands of developers who trust our platform.',
    'cta.primary': 'Start Free Trial',
    'cta.secondary': 'Contact Sales',
    'contact.title': 'Get in Touch',
    'contact.subtitle': 'We\'d love to hear from you',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.form.success': 'Thank you! Your message has been sent.',
    'contact.form.error': 'Something went wrong. Please try again.',
    'footer.company': 'Restroworks',
    'footer.description': 'Building the future of web development.',
    'footer.rights': 'All rights reserved.',
  },
  hi: {
    'nav.home': 'मुखपृष्ठ',
    'nav.contact': 'संपर्क',
    'nav.features': 'विशेषताएँ',
    'nav.language': 'भाषा',
    'hero.title': 'रेस्ट्रोवर्क्स में आपका स्वागत है',
    'hero.subtitle': 'आधुनिक CMS समाधान',
    'hero.description': 'हमारी उन्नत तकनीक के साथ शक्तिशाली और स्केलेबल वेबसाइट बनाएं।',
    'hero.cta.primary': 'शुरू करें',
    'hero.cta.secondary': 'और जानें',
    'features.title': 'क्यों चुनें हमें',
    'features.subtitle': 'आधुनिक वेब विकास के लिए शक्तिशाली विशेषताएँ',
    'testimonials.title': 'हमारे ग्राहक क्या कहते हैं',
    'testimonials.subtitle': 'दुनिया भर के डेवलपर्स द्वारा विश्वसनीय',
    'cta.title': 'तैयार हैं शुरू करने के लिए?',
    'cta.description': 'हजारों डेवलपर्स से जुड़ें जो हमारे प्लेटफ़ॉर्म पर भरोसा करते हैं।',
    'cta.primary': 'फ्री ट्रायल शुरू करें',
    'cta.secondary': 'सेल्स से संपर्क करें',
    'contact.title': 'संपर्क करें',
    'contact.subtitle': 'हमें आपसे सुनकर खुशी होगी',
    'contact.form.name': 'पूरा नाम',
    'contact.form.email': 'ईमेल पता',
    'contact.form.subject': 'विषय',
    'contact.form.message': 'संदेश',
    'contact.form.submit': 'संदेश भेजें',
    'contact.form.success': 'धन्यवाद! आपका संदेश भेज दिया गया है।',
    'contact.form.error': 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
    'footer.company': 'Restroworks',
    'footer.description': 'वेब विकास का भविष्य बना रहे हैं।',
    'footer.rights': 'सर्वाधिकार सुरक्षित।',
  },
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'hi')) {
      setLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('language', language)
    // Set cookie for server-side access
    document.cookie = `language=${language}; path=/; max-age=${60 * 60 * 24 * 365}`
  }, [language])

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations[typeof language]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
