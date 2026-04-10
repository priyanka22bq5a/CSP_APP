import { createContext, useContext, useState } from 'react';
import en from './en.json';
import te from './te.json';
import hi from './hi.json';

const translations = { en, te, hi };

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('ecosaver-lang') || 'en';
  });

  const t = (key) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  const changeLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem('ecosaver-lang', newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
