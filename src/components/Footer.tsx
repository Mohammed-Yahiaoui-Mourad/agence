import React from 'react';
import { useLanguageTheme } from './LanguageThemeContext';
import { translations } from '../translations';
import { Instagram, Linkedin, Github, Heart, Twitter } from 'lucide-react';

export default function Footer() {
  const { language, isDark } = useLanguageTheme();
  const t = translations[language];

  const handleScrollToSection = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector(id);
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
  };

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.specialFeature, href: '#qr-solution' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <footer className={`border-t transition-colors duration-300 ${
      isDark ? 'bg-[#020202] border-zinc-900/40 text-zinc-400' : 'bg-slate-50 border-zinc-200 text-zinc-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        {/* Top block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start text-left mb-12">
          {/* Company branding summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-base">
                Ω
              </div>
              <span className="font-sans font-bold text-lg tracking-tight bg-gradient-to-r from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent">
                moryase<span className="text-indigo-500">.</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
          </div>

          {/* Quick links sitemap */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
              Sitemap
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleScrollToSection(link.href, e)}
                  className={`text-xs transition-colors hover:text-indigo-500`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Services shortcut links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
              {language === 'ar' ? 'مكاتب الوكالة' : language === 'en' ? 'Sectors' : 'Atelier'}
            </h4>
            <div className="text-xs space-y-2">
              <div>Oran, Algeria</div>
              <div className="flex items-center gap-2.5 mt-4">
                <a href="https://www.instagram.com/mourad_med_yahiaoui?igsh=YzljYTk1ODg3Zg==" target="_blank" rel="noreferrer" className="hover:text-indigo-500 transition-colors">
                  <Instagram className="h-4.5 w-4.5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-indigo-500 transition-colors">
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-indigo-500 transition-colors">
                  <Github className="h-4.5 w-4.5" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-indigo-500 transition-colors">
                  <Twitter className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright statement */}
        <div className="pt-8 border-t border-zinc-200/5 dark:border-zinc-850/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div>
            &copy; {new Date().getFullYear()} moryase. {t.footer.rights}
          </div>
          <div className="flex items-center gap-1">
            <span>{t.footer.madeWith}</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
            <span>in Oran, Algeria</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
