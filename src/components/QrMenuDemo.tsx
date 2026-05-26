import React, { useState } from 'react';
import { useLanguageTheme } from './LanguageThemeContext';
import { translations } from '../translations';
import { QrCode, Smartphone, ShoppingCart, Check, Sparkles, ChefHat } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function QrMenuDemo() {
  const { language, isDark, dir } = useLanguageTheme();
  const t = translations[language];

  // Simulator State Inside the phone preview
  const [activeCategory, setActiveCategory] = useState<'starters' | 'mains' | 'desserts' | 'drinks'>('mains');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isOrdered, setIsOrdered] = useState(false);

  const dishesData = [
    {
      id: 'salad',
      category: 'starters',
      price: 14.00,
      image: 'bg-gradient-to-tr from-emerald-500/20 to-teal-500/15',
      emoji: '🥗',
      info: t.specialFeature.restaurantDemo.dishes.salad
    },
    {
      id: 'burger',
      category: 'mains',
      price: 24.50,
      image: 'bg-gradient-to-tr from-amber-600/20 to-orange-500/15',
      emoji: '🍔',
      info: t.specialFeature.restaurantDemo.dishes.burger
    },
    {
      id: 'steak',
      category: 'mains',
      price: 32.00,
      image: 'bg-gradient-to-tr from-rose-500/20 to-orange-400/15',
      emoji: '🥩',
      info: t.specialFeature.restaurantDemo.dishes.steak
    },
    {
      id: 'lava',
      category: 'desserts',
      price: 12.50,
      image: 'bg-gradient-to-tr from-amber-900/40 to-yellow-600/15',
      emoji: '🍫',
      info: t.specialFeature.restaurantDemo.dishes.lava
    },
    {
      id: 'lemonade',
      category: 'drinks',
      price: 8.00,
      image: 'bg-gradient-to-tr from-red-500/20 to-pink-500/15',
      emoji: '🍹',
      info: t.specialFeature.restaurantDemo.dishes.lemonade
    }
  ];

  const filteredDishes = dishesData.filter(d => d.category === activeCategory);

  const addToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    // Clear ordered status on additions
    setIsOrdered(false);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const updated = { ...prev };
      if (updated[id] <= 1) {
        delete updated[id];
      } else {
        updated[id]--;
      }
      return updated;
    });
  };

  const totalCartCount = Object.values(cart).reduce((sum, count) => (sum as number) + (count as number), 0) as number;

  const calculateTotal = () => {
    return Object.entries(cart).reduce((total, [id, count]) => {
      const dish = dishesData.find(d => d.id === id);
      return (total as number) + (dish ? dish.price * (count as number) : 0);
    }, 0).toFixed(2);
  };

  const executeOrder = () => {
    setIsOrdered(true);
    setCart({});
  };

  return (
    <section id="qr-solution" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className={`absolute bottom-[-10%] right-[5%] w-[400px] h-[400px] rounded-full blur-[130px] opacity-15 ${
          isDark ? 'bg-indigo-600/10' : 'bg-indigo-100/30'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-200/15 dark:border-zinc-800/15 bg-blue-500/5 text-blue-500 text-xs font-bold uppercase tracking-wider mb-4">
            {t.specialFeature.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight mb-4">
            {t.specialFeature.title}
          </h2>
          <p className={`text-lg leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            {t.specialFeature.desc1}
          </p>
        </div>

        {/* Layout: Info/QR on Left, Simulator on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column (Info & Interactive QR card) */}
          <div className="lg:col-span-5 space-y-8">
            <p className={`leading-relaxed text-base ${isDark ? 'text-zinc-405 text-zinc-400' : 'text-zinc-600'}`}>
              {t.specialFeature.desc2}
            </p>

            {/* Simulated QR Poster / Card */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              className={`p-6 sm:p-8 rounded-3xl border text-center transition-all ${
                isDark 
                  ? 'bg-zinc-950/40 border-zinc-850 hover:border-zinc-800 shadow-2xl' 
                  : 'bg-white border-zinc-200 hover:border-zinc-300 shadow-md'
              }`}
            >
              <div className="flex justify-center mb-6 relative">
                {/* Decorative border brackets */}
                <div className="absolute -inset-2 border-2 border-indigo-500/30 rounded-2xl pointer-events-none scale-95 opacity-50" />
                
                {/* Simulated Custom Premium Stylised QR Code with Devhouse branding */}
                <div className="p-4 bg-white rounded-2xl shadow-xl border border-zinc-100 relative group overflow-hidden">
                  <div className="absolute -inset-10 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  
                  {/* SVG QR representation */}
                  <svg className="h-44 w-44 text-zinc-900" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Corners */}
                    <rect x="2" y="2" width="26" height="26" stroke="currentColor" strokeWidth="6" rx="3" />
                    <rect x="9" y="9" width="12" height="12" fill="currentColor" rx="1" />
                    <rect x="72" y="2" width="26" height="26" stroke="currentColor" strokeWidth="6" rx="3" />
                    <rect x="79" y="9" width="12" height="12" fill="currentColor" rx="1" />
                    <rect x="2" y="72" width="26" height="26" stroke="currentColor" strokeWidth="6" rx="3" />
                    <rect x="9" y="79" width="12" height="12" fill="currentColor" rx="1" />
                    {/* Alignment marker */}
                    <rect x="76" y="76" width="10" height="10" stroke="currentColor" strokeWidth="3" rx="1" />
                    {/* Random beautiful microcode matrix lines */}
                    <path d="M38 4h6M38 12h8M48 4h12M60 12h4M38 20h12M44 26h8M60 26h6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <path d="M72 38h8M86 38h10M72 46h4M84 46h8M72 54h14M82 62h12M90 70h4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <path d="M4 38h12M24 38h8M4 46h8M18 46h14M4 54h6M18 54h8M4 62h14M24 62h8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <path d="M38 38h4v12h6M48 38h12v4M38 58h14M44 68h8v12M38 78h4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <path d="M58 48h10M58 58h4M58 68h14M58 78h8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    {/* Embedded Devhouse heart logo in center */}
                    <rect x="42" y="42" width="16" height="16" fill="white" rx="3" />
                    <circle cx="50" cy="50" r="5" fill="#4f46e5" />
                  </svg>
                </div>
              </div>

              <div className="space-y-2">
                <ChefHat className="h-5 w-5 mx-auto text-indigo-500" />
                <h4 className="font-bold text-base">{t.specialFeature.scanMe}</h4>
                <p className={`text-xs max-w-xs mx-auto ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  {language === 'ar' 
                    ? 'اضغط على أزرار التصفح والإضافة بالهاتف المقابل لمشاهدة الاستجابة الفورية للمنيو' 
                    : 'Click categories & add dishes in the phone mockup next to this to trigger live app responses.'}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column (Realistic Smartphone Menu Simulator) */}
          <div className="lg:col-span-7 flex justify-center">
            
            <div className={`relative h-[660px] w-[330px] rounded-[48px] border-8 shadow-2xl overflow-hidden transition-all flex flex-col ${
              isDark 
                ? 'bg-[#0f0f15] border-zinc-800 shadow-indigo-950/20' 
                : 'bg-stone-50 border-zinc-300 shadow-zinc-400/20'
            }`}>
              {/* Dynamic Camera Notch / Dynamic Island */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 w-28 bg-black rounded-b-2xl z-40 flex items-center justify-center">
                <div className="h-1.5 w-1.5 rounded-full bg-zinc-800/80 mr-12" />
                <div className="h-1 w-4 rounded-full bg-zinc-900" />
              </div>

              {/* Status Header Bar inside simulator */}
              <div className="h-12 flex items-end justify-between px-6 pb-2 text-[10px] font-mono select-none z-30 shrink-0">
                <span className="font-bold">12:30</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-500 font-bold">5G</span>
                  <div className="h-3.5 w-7 rounded-sm border border-current p-0.5 flex items-center">
                    <div className="h-full w-5/6 bg-current rounded-3xs" />
                  </div>
                </div>
              </div>

              {/* Live Web App Canvas inside iPhone simulator */}
              <div className="flex-1 overflow-y-auto px-4 pb-20 scrollbar-none relative" style={{ direction: dir }}>
                
                {/* Bistro Brand Banner */}
                <div className="text-center pt-4 pb-6 border-b border-zinc-200/5 dark:border-zinc-805/5 relative">
                  <div className="inline-flex h-8 w-8 rounded-full bg-indigo-600/10 text-indigo-500 items-center justify-center mb-1.5">
                    <ChefHat className="h-4 w-4" />
                  </div>
                  <h3 className="font-sans font-extrabold text-lg text-zinc-900 dark:text-white">
                    {t.specialFeature.restaurantDemo.title}
                  </h3>
                  <p className="text-[10px] text-zinc-400">
                    {t.specialFeature.restaurantDemo.tagline}
                  </p>
                </div>

                {/* Categories Tabs Selector */}
                <div className="flex gap-1.5 overflow-x-auto py-4 scrollbar-none select-none shrink-0 sticky top-0 bg-transparent backdrop-blur-md z-20">
                  {(['mains', 'starters', 'desserts', 'drinks'] as const).map((catKey) => (
                    <button
                      key={catKey}
                      onClick={() => setActiveCategory(catKey)}
                      className={`text-[10px] font-bold px-3 py-2 rounded-full whitespace-nowrap transition-colors border cursor-pointer ${
                        activeCategory === catKey
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                          : isDark
                          ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white'
                          : 'bg-white border-zinc-200 text-zinc-650 hover:text-zinc-950'
                      }`}
                    >
                      {t.specialFeature.restaurantDemo.categories[catKey]}
                    </button>
                  ))}
                </div>

                {/* Selected Category Foods List */}
                <div className="space-y-4 pt-1">
                  <AnimatePresence mode="popLayout">
                    {filteredDishes.map((dish) => {
                      const qty = cart[dish.id] || 0;
                      return (
                        <motion.div
                          key={dish.id}
                          initial={{ opacity: 0, scale: 0.95, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.3 }}
                          onClick={() => addToCart(dish.id)}
                          className={`p-3 rounded-2xl border transition-all cursor-pointer relative flex gap-3.5 group select-none ${
                            isDark 
                              ? 'bg-zinc-900/35 border-zinc-850 hover:border-zinc-800' 
                              : 'bg-white border-zinc-204 border-zinc-200 shadow-sm hover:shadow-md'
                          }`}
                        >
                          {/* Rich thumbnail container representing high-end kitchen dish representation */}
                          <div className={`h-16 w-16 rounded-xl shrink-0 ${dish.image} flex items-center justify-center text-3xl relative overflow-hidden transition-transform duration-300 group-hover:scale-105`}>
                            <span>{dish.emoji}</span>
                            {/* Tap addition animation overlay */}
                            {qty > 0 && (
                              <div className="absolute inset-0 bg-indigo-600/20 backdrop-blur-[1px] flex items-center justify-center text-xs text-indigo-400 font-extrabold">
                                +{qty}
                              </div>
                            )}
                          </div>

                          <div className="flex-1 space-y-1.5 text-left">
                            <div className="flex items-start justify-between">
                              <h4 className="font-bold text-xs pr-1 group-hover:text-indigo-500 tracking-tight transition-colors line-clamp-1">
                                {dish.info.name}
                              </h4>
                            </div>
                            <p className="text-[10px] text-zinc-400 leading-normal line-clamp-2">
                              {dish.info.desc}
                            </p>
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-xs font-mono font-extrabold text-indigo-500">
                                {dish.price.toFixed(2)} €
                              </span>
                              
                              {/* Add / Qty CTA buttons */}
                              <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                                {qty > 0 ? (
                                  <>
                                    <button 
                                      onClick={() => removeFromCart(dish.id)}
                                      className="h-5 w-5 rounded-full bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 flex items-center justify-center font-bold text-xs"
                                    >
                                      -
                                    </button>
                                    <span className="text-[11px] font-mono font-bold w-3.5 text-center">{qty}</span>
                                    <button 
                                      onClick={() => addToCart(dish.id)}
                                      className="h-5 w-5 rounded-full bg-[#3b82f6]/20 text-[#3b82f6] hover:bg-indigo-600 hover:text-white flex items-center justify-center font-bold text-xs"
                                    >
                                      +
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    onClick={() => addToCart(dish.id)}
                                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-600 text-white hover:bg-indigo-700"
                                  >
                                    {t.specialFeature.restaurantDemo.addToCart}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Simulated Order Sent Successfully screen widget */}
                <AnimatePresence>
                  {isOrdered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-x-4 top-16 bottom-20 rounded-2xl bg-indigo-950/95 border border-indigo-500/30 p-6 text-center flex flex-col items-center justify-center z-40 backdrop-blur-md"
                    >
                      <div className="h-12 w-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-4 border border-blue-500/30">
                        <Check className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-white text-base mb-2">Order Confirmed!</h4>
                      <p className="text-xs text-indigo-200 leading-relaxed mb-6">
                        {t.specialFeature.restaurantDemo.paymentSuccess}
                      </p>
                      <button
                        onClick={() => setIsOrdered(false)}
                        className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs"
                      >
                        {language === 'ar' ? 'طلب المزيد' : 'Order More'}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Sticky Table Cart Drawer inside simulator */}
              {totalCartCount > 0 && !isOrdered && (
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="absolute bottom-5 inset-x-4 p-3.5 rounded-2xl bg-indigo-600 text-white shadow-xl flex items-center justify-between z-30 cursor-pointer hover:bg-indigo-700 select-none"
                  onClick={executeOrder}
                >
                  <div className="flex items-center gap-2">
                    <div className="relative font-bold bg-white text-indigo-600 h-6 w-6 rounded-full flex items-center justify-center text-xs">
                      {totalCartCount}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider">{t.specialFeature.restaurantDemo.placeOrder}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-extrabold">{calculateTotal()} €</span>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
