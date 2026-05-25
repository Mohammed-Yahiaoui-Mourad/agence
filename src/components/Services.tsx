import { useState } from 'react';
import { useLanguageTheme } from './LanguageThemeContext';
import { translations } from '../translations';
import { Globe, Smartphone, Palette, Bot, Server, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Services() {
  const { language, isDark } = useLanguageTheme();
  const t = translations[language];

  // We can track the active tab/category for details, or just render all as beautiful grid cards with visual widgets.
  // Rendering all as beautiful grid cards is magnificent because it shows all services transparently in a professional bento layout!
  const categoriesList = [
    {
      id: 'web',
      icon: Globe,
      color: 'blue',
      badge: 'Web & SaaS',
      headline: t.services.categories.webDev.title,
      text: t.services.categories.webDev.desc,
      items: t.services.categories.webDev.items,
      gradient: 'from-blue-600/10 via-indigo-600/5 to-transparent',
      glowColor: 'group-hover:shadow-blue-500/10'
    },
    {
      id: 'app',
      icon: Smartphone,
      color: 'purple',
      badge: 'Native Apps',
      headline: t.services.categories.appDev.title,
      text: t.services.categories.appDev.desc,
      items: t.services.categories.appDev.items,
      gradient: 'from-purple-600/10 via-pink-600/5 to-transparent',
      glowColor: 'group-hover:shadow-purple-500/10'
    },
    {
      id: 'design',
      icon: Palette,
      color: 'emerald',
      badge: 'UX / UI Design',
      headline: t.services.categories.design.title,
      text: t.services.categories.design.desc,
      items: t.services.categories.design.items,
      gradient: 'from-emerald-600/10 via-teal-600/5 to-transparent',
      glowColor: 'group-hover:shadow-emerald-500/10'
    },
    {
      id: 'ai',
      icon: Bot,
      color: 'indigo',
      badge: 'AI & Automate',
      headline: t.services.categories.aiAutomation.title,
      text: t.services.categories.aiAutomation.desc,
      items: t.services.categories.aiAutomation.items,
      gradient: 'from-indigo-600/10 via-purple-600/5 to-transparent',
      glowColor: 'group-hover:shadow-indigo-500/10'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue': return { text: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' };
      case 'purple': return { text: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/20' };
      case 'emerald': return { text: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' };
      case 'indigo': return { text: 'text-indigo-500', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' };
      case 'rose': return { text: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20' };
      default: return { text: 'text-indigo-500', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' };
    }
  };

  return (
    <section id="services" className={`py-24 sm:py-32 relative overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-[#050508]' : 'bg-slate-100/50'
    }`}>
      {/* Background radial soft light */}
      <div className="absolute inset-x-0 top-0 h-40 pointer-events-none bg-gradient-to-b from-transparent to-transparent" />
      <div className={`absolute bottom-[10%] left-[20%] w-[500px] h-[500px] rounded-full blur-[130px] opacity-15 pointer-events-none ${
        isDark ? 'bg-blue-600/10' : 'bg-blue-100/30'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-zinc-200/10 dark:border-zinc-800/10 bg-indigo-500/5 text-indigo-500 text-xs font-bold uppercase tracking-widest mb-4"
          >
            ⭐ PREMIUM WORKSHOPS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-sans font-bold tracking-tight mb-4"
          >
            {t.services.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-lg ${isDark ? 'text-zinc-400' : 'text-zinc-650 text-zinc-600'}`}
          >
            {t.services.subtitle}
          </motion.p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categoriesList.map((cat, index) => {
            const IconComponent = cat.icon;
            const colors = getColorClasses(cat.color);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className={`group rounded-2xl border p-6 sm:p-8 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isDark
                    ? 'bg-zinc-950/40 border-zinc-850 hover:bg-zinc-950 hover:border-zinc-700/80 shadow-2xl'
                    : 'bg-white border-zinc-200 hover:border-zinc-300 shadow-sm hover:shadow-md'
                } ${cat.glowColor}`}
              >
                {/* Background Dynamic Gradient Blend */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-350 z-0 pointer-events-none`} />

                <div className="relative z-10 space-y-6">
                  {/* Category Pill and Icon */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md ${colors.bg} ${colors.text} ${colors.border} border`}>
                      {cat.badge}
                    </span>
                    <div className={`p-3 rounded-xl border ${colors.bg} ${colors.text} ${colors.border} transition-transform duration-300 group-hover:scale-110`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Headline & Text content */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold tracking-tight">{cat.headline}</h3>
                    <p className={`text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                      {cat.text}
                    </p>
                  </div>

                  {/* Bullets List */}
                  <div className="space-y-2.5 pt-4 border-t border-zinc-200/10 dark:border-zinc-800/10">
                    {cat.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className={`h-4 w-4 shrink-0 outline-none ${colors.text}`} />
                        <span className={isDark ? 'text-zinc-350' : 'text-zinc-600'}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Corner design element */}
                <div className="absolute bottom-2 right-2 h-8 w-8 rounded-br-2xl border-b border-r border-zinc-200/5 dark:border-zinc-805/5 z-0" />
              </motion.div>
            );
          })}

          {/* Special Custom "Tell Us Your Idea" Interactive Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group border-dashed select-none min-h-[350px] ${
              isDark
                ? 'bg-zinc-950/20 border-zinc-800 hover:border-zinc-600 hover:bg-zinc-950/40'
                : 'bg-white border-zinc-300 hover:border-zinc-400'
            }`}
          >
            <div className="space-y-4">
              <span className={`text-xs font-mono uppercase tracking-widest ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                {language === 'ar' ? 'مشروع فريد ؟' : language === 'en' ? 'Custom Scope ?' : 'Besoin spécifique ?'}
              </span>
              <h3 className="text-xl font-bold tracking-tight">
                {language === 'ar'
                  ? 'هل لديك متطلبات تقنية فريدة لم يتم ذكرها ؟'
                  : language === 'en'
                  ? 'Have an unprecedented technical vision?'
                  : 'Vous avez un projet hors du commun ?'}
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {language === 'ar'
                  ? 'فريق المهندسين لدينا جاهز لبناء أي فكرة رقمية تملكها، من تكاملات كبرى وحتى روبوتات متطورة.'
                  : language === 'en'
                  ? 'Our tech leads are always excited to engineer intricate custom logic, proprietary APIs, or automated networks.'
                  : 'Notre atelier d\'ingénieurs est prêt à concevoir des workflows inédits, des connecteurs d\'API haut débit ou des architectures complexes.'}
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-6 font-bold text-sm text-indigo-500 select-all hover:text-indigo-400 self-start transition-colors"
            >
              <span>{language === 'ar' ? 'ابدأ التخطيط معنا' : language === 'en' ? 'Start Planning' : 'Planifier ensemble'}</span>
              <span>→</span>
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
