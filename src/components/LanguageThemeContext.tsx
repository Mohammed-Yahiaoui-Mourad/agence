import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageThemeContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isDark: boolean;
  toggleTheme: () => void;
  dir: 'ltr' | 'rtl';
}

const LanguageThemeContext = createContext<LanguageThemeContextType | undefined>(undefined);

export function LanguageThemeProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');
  const [isDark, setIsDark] = useState<boolean>(true); // default to dark as requested

  const toggleTheme = () => setIsDark(prev => !prev);

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  // Apply RTL/LTR to index or document element
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [language, dir]);

  return (
    <LanguageThemeContext.Provider value={{ language, setLanguage, isDark, toggleTheme, dir }}>
      <div className={isDark ? 'dark bg-[#030303] text-zinc-100 min-h-screen transition-colors duration-300' : 'bg-slate-50 text-zinc-900 min-h-screen transition-colors duration-300'}>
        {children}
      </div>
    </LanguageThemeContext.Provider>
  );
}

export function useLanguageTheme() {
  const context = useContext(LanguageThemeContext);
  if (!context) {
    throw new Error('useLanguageTheme must be used within a LanguageThemeProvider');
  }
  return context;
}
