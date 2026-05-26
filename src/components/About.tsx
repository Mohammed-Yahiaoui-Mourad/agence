import { useLanguageTheme } from './LanguageThemeContext';
import { translations } from '../translations';
import { Code, Zap, Smartphone, HeartHandshake, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const { language, isDark } = useLanguageTheme();
  const t = translations[language];

  const strengthList = [
    {
      key: 'custom',
      icon: Code,
      color: 'from-blue-500 to-indigo-500',
      data: t.about.strengths.custom,
    },
    {
      key: 'performance',
      icon: Zap,
      color: 'from-amber-400 to-orange-500',
      data: t.about.strengths.performance,
    },
    {
      key: 'responsive',
      icon: Smartphone,
      color: 'from-emerald-400 to-teal-500',
      data: t.about.strengths.responsive,
    },
    {
      key: 'maintenance',
      icon: HeartHandshake,
      color: 'from-purple-500 to-pink-500',
      data: t.about.strengths.maintenance,
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Glow Backdrops */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className={`absolute top-[40%] right-[-10%] w-[450px] h-[450px] rounded-full blur-[140px] opacity-20 ${
          isDark ? 'bg-indigo-600/10' : 'bg-indigo-100/30'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <Award className="h-5 w-5 text-indigo-500" />
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-500">
              Devhouse Tech Craft
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-sans font-bold tracking-tight mb-4 text-zinc-900 dark:text-white"
          >
            {t.about.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-lg sm:text-xl leading-relaxed font-semibold transition-colors duration-250 ${
              isDark ? 'text-zinc-100' : 'text-zinc-900'
            }`}
          >
            {t.about.subtitle}
          </motion.p>
        </div>

        {/* Strengths Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {strengthList.map((strength, index) => {
            const IconComponent = strength.icon;
            return (
              <motion.div
                key={strength.key}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                  isDark
                    ? 'bg-zinc-950/60 border-zinc-850 hover:border-zinc-700/80 hover:bg-zinc-950'
                    : 'bg-white border-zinc-200/80 hover:border-zinc-300/80 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Visual Accent Hover Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${strength.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-305 origin-left`} />

                <div className="flex gap-5 items-start">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${strength.color} text-white shadow-lg`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold tracking-tight">{strength.data.title}</h3>
                    <p className={`leading-relaxed text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                      {strength.data.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
