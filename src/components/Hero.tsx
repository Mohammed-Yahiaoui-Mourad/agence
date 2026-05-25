import { useLanguageTheme } from './LanguageThemeContext';
import { translations } from '../translations';
import { ArrowRight, Sparkles, Mail, Instagram, ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const { language, isDark, dir } = useLanguageTheme();
  const t = translations[language];

  const handleScrollToSection = (id: string) => {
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

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background radial and linear glows inspired by Vercel/Linear */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {isDark ? (
          <>
            {/* Dark Mode Backgrounds */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/10 blur-[130px]" />
            <div className="absolute bottom-[10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/10 blur-[150px]" />
            <div className="absolute top-[20%] left-[45%] -translate-x-1/2 w-[800px] h-[350px] bg-indigo-500/[0.04] rounded-full blur-[140px]" />
            {/* Neon Accent Mesh Grid Grid */}
            <div 
              className="absolute inset-0 opacity-[0.015]"
              style={{
                backgroundImage: `radial-gradient(ellipse at center, transparent 30%, #4f46e5 100%), 
                                   linear-gradient(to right, #ffffff 1px, transparent 1px), 
                                   linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
                backgroundSize: '100% 100%, 40px 40px, 40px 40px'
              }}
            />
          </>
        ) : (
          <>
            {/* Light Mode Backgrounds */}
            <div className="absolute top-[-5%] left-[-5%] w-[45%] h-[45%] rounded-full bg-blue-200/20 blur-[100px]" />
            <div className="absolute bottom-[5%] right-[-5%] w-[50%] h-[50%] rounded-full bg-purple-200/25 blur-[120px]" />
            {/* Fine Light Mesh Grid */}
            <div 
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(to right, #000000 1px, transparent 1px), 
                                   linear-gradient(to bottom, #000000 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }}
            />
          </>
        )}
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Animated badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider mb-6 sm:mb-8 shadow-sm backdrop-blur-md ${
            isDark 
              ? 'bg-zinc-950/60 border-zinc-800 text-indigo-400' 
              : 'bg-white/70 border-zinc-200/80 text-indigo-700'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>{t.hero.badge}</span>
        </motion.div>

        {/* Big premium headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight leading-[1.1] sm:leading-[1.08] mb-6 max-w-4xl mx-auto"
        >
          {language === 'ar' ? (
            <span className="bg-gradient-to-r from-zinc-900 via-indigo-950 to-zinc-900 dark:from-white dark:via-zinc-100 dark:to-zinc-300 bg-clip-text text-transparent">
              {t.hero.title}
            </span>
          ) : (
            <>
              Nous créons des{' '}
              <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent font-extrabold">
                sites web
              </span>
              ,{' '}
              <span className="bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 bg-clip-text text-transparent font-extrabold">
                applications
              </span>{' '}
              {language === 'fr' ? 'et solutions digitales modernes' : 'and modern digital solutions'}{' '}
              {language === 'fr' 
                ? 'qui aident les entreprises à vendre plus et travailler mieux.' 
                : 'that help businesses sell more and work better.'}
            </>
          )}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed ${
            isDark ? 'text-zinc-400' : 'text-zinc-650 text-zinc-600'
          }`}
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Multi CTA Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none"
        >
          {/* CTA 2: Voir nos solutions */}
          <button
            onClick={() => handleScrollToSection('#services')}
            className={`w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4.5 rounded-2xl border font-semibold text-base transition-all hover:scale-[1.01] cursor-pointer ${
              isDark
                ? 'border-zinc-800 bg-zinc-950/40 text-zinc-200 hover:text-white hover:bg-zinc-900 hover:border-zinc-700'
                : 'border-zinc-200 bg-white text-zinc-700 hover:text-zinc-900 hover:bg-zinc-50 shadow-sm'
            }`}
          >
            <span>{t.hero.ctaProjects}</span>
          </button>
        </motion.div>

        {/* Subtle dashboard-style geometric grid background overlay under the text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 sm:mt-20 md:mt-24 pointer-events-none relative select-none"
        >
          <div className="relative mx-auto max-w-4xl p-2 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-100/10 dark:bg-zinc-900/10 backdrop-blur-[2px] shadow-2xl">
            {/* Elegant glassmorphic visual pattern instead of static image */}
            <div className={`aspect-[16/9] w-full rounded-xl overflow-hidden relative flex items-center justify-center ${
              isDark ? 'bg-[#0a0a0c]' : 'bg-slate-100'
            }`}>
              <div className="absolute inset-x-0 top-0 h-10 border-b border-zinc-250 dark:border-zinc-850 bg-white/20 dark:bg-zinc-950/40 backdrop-blur-md flex items-center px-4 gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <div className="h-4.5 w-44 rounded-md bg-zinc-200/50 dark:bg-zinc-900/60 ml-4 border border-zinc-300/20 dark:border-zinc-800/20" />
              </div>
              
              {/* Complex floating layout graphs */}
              <div className="grid grid-cols-12 gap-4 w-full h-full pt-14 p-6 text-left">
                <div className="col-span-8 flex flex-col justify-between h-full bg-[#111116]/40 dark:bg-[#0d0d10]/40 p-4 border border-zinc-200/10 rounded-lg">
                  <div className="space-y-2">
                    <div className="h-3 w-1/4 bg-indigo-500/20 rounded" />
                    <div className="h-5 w-3/4 bg-zinc-300/10 rounded" />
                  </div>
                  {/* Grid Lines mockup */}
                  <div className="h-24 w-full flex items-end gap-1.5 opacity-40">
                    {[35, 60, 45, 80, 50, 95, 75, 110, 85, 120, 65, 130].map((h, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-blue-600 to-indigo-500 rounded-sm"
                        style={{ height: `${(h / 130) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="col-span-4 flex flex-col justify-between gap-3 h-full">
                  <div className="flex-1 bg-gradient-to-tr from-purple-500/5 to-pink-500/10 p-4 border border-zinc-200/10 rounded-lg flex flex-col justify-between">
                    <div className="h-2 w-1/3 bg-purple-400/30 rounded" />
                    <div className="h-4 w-1/2 bg-white/20 rounded" />
                  </div>
                  <div className="flex-1 bg-gradient-to-br from-indigo-500/5 to-blue-500/10 p-4 border border-zinc-200/10 rounded-lg flex flex-col justify-between">
                    <div className="h-2 w-1/2 bg-blue-400/30 rounded" />
                    <div className="h-4 w-1/3 bg-white/20 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer opacity-80 hover:opacity-100 transition-opacity" onClick={() => handleScrollToSection('#about')}>
          <span className={`text-xs font-mono uppercase tracking-widest ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>SCROLL</span>
          <motion.div
            animate={{
              y: [0, 5, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <ArrowDown className="h-4 w-4 text-indigo-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
