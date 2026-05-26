import { useLanguageTheme } from './LanguageThemeContext';
import { translations } from '../translations';
import { Mail, Instagram, MessageCircle, Facebook, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const { language, isDark } = useLanguageTheme();
  const t = translations[language];

  // Beautiful curated communication channels of Devhouse
  const channels = [
    {
      id: 'instagram',
      name: 'Instagram',
      subtitle: language === 'ar' ? 'غير متوفر حاليا على إنستغرام' : language === 'fr' ? 'Compte Instagram non disponible' : 'Instagram currently unavailable',
      value: language === 'ar' ? 'غير متاح' : language === 'fr' ? 'Non disponible' : 'Unavailable',
      icon: Instagram,
      gradient: 'from-pink-500 via-red-500 to-yellow-500',
      textColor: 'text-pink-500',
      bgColor: 'bg-pink-500/10',
      borderColor: 'border-pink-500/20'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      subtitle: language === 'ar' ? 'غير متوفر حاليا على واتساب' : language === 'fr' ? 'Compte WhatsApp non disponible' : 'WhatsApp currently unavailable',
      value: language === 'ar' ? 'غير متاح' : language === 'fr' ? 'Non disponible' : 'Unavailable',
      icon: MessageCircle,
      gradient: 'from-emerald-600 to-teal-500',
      textColor: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20'
    },
    {
      id: 'facebook',
      name: 'Facebook',
      subtitle: language === 'ar' ? 'غير متوفر حاليا على فيسبوك' : language === 'fr' ? 'Compte Facebook non disponible' : 'Facebook currently unavailable',
      value: language === 'ar' ? 'غير متاح' : language === 'fr' ? 'Non disponible' : 'Unavailable',
      icon: Facebook,
      gradient: 'from-blue-600 to-indigo-600',
      textColor: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      id: 'email',
      name: 'Email',
      subtitle: language === 'ar' ? 'أرسل لنا تفاصيل مشروعك عبر البريد' : language === 'fr' ? 'Écrivez-nous par courrier électronique' : 'Send us your project details by mail',
      value: 'deev.houuse@gmail.com',
      href: 'mailto:deev.houuse@gmail.com',
      icon: Mail,
      gradient: 'from-indigo-600 to-purple-500',
      textColor: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10',
      borderColor: 'border-indigo-500/20'
    }
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background glow visual elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-[-5%] right-[-5%] w-[450px] h-[450px] rounded-full blur-[140px] opacity-15 ${
          isDark ? 'bg-indigo-600/10' : 'bg-indigo-150/20'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Segment */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-500 block mb-2 font-mono">
            ✉️ DIRECT CHANNELS
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
            {t.contact.title}
          </h2>
          <p className={`text-base leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-650 text-zinc-600'}`}>
            {t.contact.subtitle}
          </p>
        </div>

        {/* Channels Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (Short presentation & Availability badge of Oran, Algeria) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className={`p-8 rounded-3xl border ${
              isDark ? 'bg-[#0a0a0d]/60 border-zinc-850' : 'bg-slate-50 border-zinc-200'
            }`}>
              <div className="flex gap-1.5 items-center mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-mono tracking-wider font-extrabold uppercase text-emerald-500">
                  {language === 'ar' ? 'متاح للعمل فوراً' : 'Available instantly'}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-3 tracking-tight">
                {language === 'ar' ? 'تواصل معنا في أي وقت' : language === 'fr' ? 'Discutons de votre vision' : 'Let’s map your roadmap'}
              </h3>
              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-zinc-400' : 'text-zinc-650'}`}>
                {language === 'ar' 
                  ? 'اختر وسيلة التواصل التي تفضلها من بين الخيارات المتاحة، وسيقوم مبرمجو ومصممو وكالة Devhouse بالرد عليكم مباشرة للتخطيط لمشروعكم الرقمي القادم.'
                  : language === 'fr'
                  ? 'Choisissez le moyen de communication qui vous convient. Les développeurs et designers de l\'agence Devhouse vous répondront directement pour concevoir votre futur produit digital.'
                  : 'Select your preferred direct messaging channel below. The developers and designers of Devhouse agency will respond directly to craft your next digital project.'}
              </p>
              
              <div className="pt-4 border-t border-zinc-200/10 dark:border-zinc-800/10 text-xs text-zinc-500 space-y-2">
                <div>HQ Location: <strong className="text-zinc-800 dark:text-zinc-300">Oran, Algeria</strong></div>
                <div>Hours: <strong className="text-zinc-800 dark:text-zinc-300">Mon - Sun (24/7 Support)</strong></div>
              </div>
            </div>
          </div>

          {/* Right Column (The 4 interactive Direct Contact cards) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {channels.map((ch, index) => {
                const IconComponent = ch.icon;
                const Wrapper = ch.href ? motion.a : motion.div;
                return (
                  <Wrapper
                    key={ch.id}
                    {...(ch.href ? { href: ch.href, target: '_blank', rel: 'noreferrer' } : {})}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className={`block p-6 rounded-3xl border transition-all text-left relative overflow-hidden group ${
                      isDark
                        ? 'bg-zinc-950/40 border-zinc-855 hover:border-zinc-700/80 hover:bg-zinc-950 shadow-2xl'
                        : 'bg-white border-zinc-200/80 hover:border-zinc-300/80 shadow-sm hover:shadow-md'
                    }`}
                  >
                    {/* Corner gradient backdrop on hover */}
                    <div className={`absolute top-0 right-0 h-24 w-24 bg-gradient-to-br ${ch.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-350 rounded-bl-full z-0`} />
                    
                    <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
                      <div className="flex items-center justify-between">
                        <div className={`p-3 rounded-2xl ${ch.bgColor} ${ch.textColor} ${ch.borderColor} border`}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                        {ch.href ? (
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 text-xs text-indigo-500 font-bold font-mono">
                            <span>OPEN</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </div>
                        ) : (
                          <div className="text-xs text-zinc-400 font-bold font-mono">
                            {language === 'ar' ? 'غير متوفر' : language === 'fr' ? 'Non disponible' : 'Unavailable'}
                          </div>
                        )}
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-extrabold text-lg text-zinc-900 dark:text-white group-hover:text-indigo-400 transition-colors">
                          {ch.name}
                        </h4>
                        <p className={`text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                          {ch.subtitle}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-200/10 dark:border-zinc-800/10">
                        <span className={`text-xs font-mono font-bold ${isDark ? 'text-zinc-300' : 'text-zinc-805'}`}>
                          {ch.value}
                        </span>
                      </div>
                    </div>
                  </Wrapper>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
