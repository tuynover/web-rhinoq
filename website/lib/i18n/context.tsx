'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { en, Dictionary } from './dictionaries/en';
import { vi } from './dictionaries/vi';

export type Language = 'en' | 'vi';

interface I18nContextType {
  lang: Language;
  t: Dictionary;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const dictionaries: Record<Language, Dictionary> = {
  en,
  vi,
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('rhinoq_lang') as Language;
    if (saved && (saved === 'en' || saved === 'vi')) {
      setLang(saved);
    }
  }, []);

  const setLanguage = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem('rhinoq_lang', newLang);
  };

  const toggleLanguage = () => {
    const nextLang = lang === 'en' ? 'vi' : 'en';
    setLanguage(nextLang);
  };

  return (
    <I18nContext.Provider
      value={{
        lang,
        t: dictionaries[lang],
        setLanguage,
        toggleLanguage,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
