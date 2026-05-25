import React, { useState } from 'react';
import { useLanguageTheme } from './LanguageThemeContext';
import { translations } from '../translations';
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { language, setLanguage, isDark, toggleTheme, dir } = useLanguageTheme();
  const t = translations[language];
  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const navItems = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.specialFeature, href: '#qr-solution' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  const languages = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
      isDark ? 'bg-[#030303]/80 border-zinc-800/60' : 'bg-white/80 border-zinc-200/60'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                Ω
              </div>
              <span className="font-sans font-bold text-xl tracking-tight bg-gradient-to-r from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent">
                Notre<span className="text-indigo-500"> Agence</span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isDark
                    ? 'text-zinc-400 hover:text-white hover:bg-zinc-900/40'
                    : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Actions: Theme Toggle, Language Select */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-lg border transition-all duration-300 ${
                isDark
                  ? 'border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 bg-zinc-950/40'
                  : 'border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 bg-white shadow-sm'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
            </button>

            {/* Language Selection */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                  isDark
                    ? 'border-zinc-800 text-zinc-300 bg-zinc-950/40 hover:bg-zinc-900'
                    : 'border-zinc-200 text-zinc-700 bg-white hover:bg-zinc-50'
                }`}
              >
                <Globe className="h-4 w-4 text-zinc-400" />
                <span>{language.toUpperCase()}</span>
                <ChevronDown className="h-3 w-3 text-zinc-400 transition-transform duration-200" style={{ transform: langMenuOpen ? 'rotate(180deg)' : 'none' }} />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className={`absolute right-0 mt-2 w-36 rounded-xl border p-1 shadow-xl z-20 ${
                        isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-350' : 'bg-white border-zinc-100 text-zinc-700'
                      }`}
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code as any);
                            setLangMenuOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors duration-150 flex items-center justify-between ${
                            language === lang.code
                              ? isDark
                                ? 'bg-indigo-600/25 text-indigo-400'
                                : 'bg-indigo-50 text-indigo-600'
                              : isDark
                              ? 'hover:bg-zinc-900 hover:text-white'
                              : 'hover:bg-zinc-50 hover:text-zinc-900'
                          }`}
                        >
                          <span>{lang.label}</span>
                          {language === lang.code && <div className="h-1.5 w-1.5 rounded-full bg-indigo-500" />}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border transition-all ${
                isDark
                  ? 'border-zinc-800 text-zinc-400 bg-zinc-950/40'
                  : 'border-zinc-200 text-zinc-500 bg-white shadow-sm'
              }`}
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
            </button>

            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className={`p-2 rounded-lg border text-sm font-medium transition-all flex items-center gap-1 ${
                  isDark ? 'border-zinc-800 text-zinc-400 bg-zinc-950/40' : 'border-zinc-200 text-zinc-600 bg-white'
                }`}
              >
                <Globe className="h-4 w-4" />
                <span className="text-xs">{language.toUpperCase()}</span>
              </button>
              <AnimatePresence>
                {langMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setLangMenuOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className={`absolute right-0 mt-2 w-32 rounded-xl border p-1 shadow-lg z-20 ${
                        isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-300' : 'bg-white border-zinc-100 text-zinc-700'
                      }`}
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code as any);
                            setLangMenuOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors ${
                            language === lang.code
                              ? 'bg-indigo-600/20 text-indigo-400 font-semibold'
                              : 'hover:bg-zinc-900'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg border transition-colors ${
                isDark ? 'border-zinc-800 text-zinc-400 hover:text-white bg-zinc-950/40' : 'border-zinc-200 text-zinc-600 bg-white'
              }`}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t overflow-hidden ${
              isDark ? 'bg-[#030303] border-zinc-800' : 'bg-white border-zinc-200'
            }`}
          >
            <div className="px-4 pt-2 pb-6 space-y-1.5 shadow-xl">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isDark
                      ? 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                  }`}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 px-4">
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
