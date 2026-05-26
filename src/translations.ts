import { Language, TranslationSet } from './types';

export const translations: Record<Language, TranslationSet> = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'Pourquoi nous',
      services: 'Services',
      specialFeature: 'Solution QR',
      contact: 'Contact',
    },
    hero: {
      title: 'Nous sommes une agence digitale d\'élite avec des développeurs et designers professionnels.',
      subtitle: 'Notre équipe conçoit et développe des sites web haut de gamme, applications mobiles, logiciels sur mesure, et des solutions QR codes interactives pour restaurants.',
      ctaQuote: 'Estimer un projet',
      ctaProjects: 'Découvrir nos solutions',
      ctaSocial: 'Suivre sur Instagram',
      badge: '✨ Agence Web, Mobile & Design Premium (Équipe)',
    },
    about: {
      title: 'Notre Équipe de Créateurs',
      subtitle: 'Nous sommes une agence digitale composée de développeurs et de designers professionnels.',
      strengths: {
        custom: {
          title: 'Design Artistique par nos Designers',
          desc: 'Pas de modèle générique. Notre designer conçoit un parcours utilisateur unique, moderne d\'une esthétique soignée, adapté à l\'identité de votre marque.'
        },
        performance: {
          title: 'Développement Web & Logiciel',
          desc: 'Nos développeurs transforment les maquettes en applications ultra-rapides et robustes, des sites web optimisés aux logiciels de gestion complexes.'
        },
        responsive: {
          title: 'Responsivité Totale',
          desc: 'Nos conceptions s\'adaptent élégamment et de manière entièrement responsive sur smartphones, tablettes, portables et grands écrans.'
        },
        maintenance: {
          title: 'Maintenance Continue & Support',
          desc: 'Nous surveillons votre infrastructure 24/7 pour veiller au bon déroulement de votre activité en ligne.'
        }
      }
    },
    services: {
      title: 'Notre Expertise Complète & Design Graphique',
      subtitle: 'Expertise combinée en développement technique et création graphique. De l\'idée au design, notre équipe gère tout de bout en bout.',
      categories: {
        webDev: {
          title: 'Sites Web de Haute Qualité',
          desc: 'Donnez vie à une présence en ligne majestueuse.',
          items: ['Site vitrine haut de gamme', 'E-commerce ultra-fluide', 'Dashboards Administrateurs', 'Plateformes SaaS & Portails']
        },
        appDev: {
          title: 'Applications Mobiles & Logiciels',
          desc: 'Des outils de haute technologie développés sur mesure.',
          items: ['Applications mobiles iOS & Android', 'Logiciels métier et de gestion de données', 'Systèmes ERP & CRM sur mesure', 'Développement de logiciels spécifiques']
        },
        design: {
          title: 'Design Graphique & UI/UX Professionnel',
          desc: 'L\'esthétique la plus raffinée, de l\'identité visuelle à l\'ergonomie exceptionnelle.',
          items: ['Création graphique et charte visuelle', 'UI & UX Design complet', 'Prototypage interactif', 'Design de supports digitaux']
        },
        aiAutomation: {
          title: 'Solutions QR Code Restaurant',
          desc: 'Notre menu sans contact interactif conçu pour booster vos ventes.',
          items: ['Scannage fluide instantané', 'Panier virtuel & calcul en temps réel', 'Interface élégante pour smartphone', 'Prêt à l\'emploi pour bistrots & chaînes']
        },
        maintenance: {
          title: 'Support & Optimisations',
          desc: 'Une sérénité technologique continue.',
          items: ['Support technique en continu', 'Hébergement cloud ultra-performant', 'Sauvegardes quotidiennes sécurisées', 'SEO & maintenance corrective']
        }
      }
    },
    specialFeature: {
      title: 'Menu QR Code Interactif pour Restaurants',
      badge: '⚡ Solution Prête à l\'emploi',
      desc1: 'Une solution moderne : le client scanne le QR code et consulte instantanément tout le menu directement sur son téléphone, sans avoir à manipuler un livre de menu en papier.',
      desc2: 'Le menu reste enregistré sur le smartphone du client pour qu\'il puisse le consulter à tout moment. C\'est rapide, écologique, et entièrement personnalisable selon vos besoins.',
      scanMe: 'Scannez le code ou cliquez sur le mobile pour tester',
      restaurantDemo: {
        title: 'Le Bistro Étoilé',
        tagline: 'Expérience Culinaire Moderne',
        categories: {
          starters: 'Entrées',
          mains: 'Plats',
          desserts: 'Desserts',
          drinks: 'Boissons'
        },
        dishes: {
          salad: { name: 'Méli-mélo du Jardin', desc: 'Légumes bio croquants, herbes rares et vinaigrette aux agrumes.' },
          burger: { name: 'Le Burger Signature', desc: 'Bœuf premium grillé, cheddar affiné, oignons caramélisés et sauce maison.' },
          steak: { name: 'Pavé de Saumon Sauvage', desc: 'Riz noir impérial, poêlée de saison et purée de citron yuzu.' },
          lava: { name: 'Moelleux Cacao Sacré', desc: 'Cœur coulant au chocolat noir 75% d\'Équateur, glace vanille bourbon.' },
          lemonade: { name: 'Limonade Hibiscus & Menthe', desc: 'Infusion fraîche de fleurs d\'hibiscus bio et feuilles de menthe douce.' }
        },
        addToCart: 'Ajouter',
        added: 'Ajouté !',
        total: 'Total de votre table',
        paymentSuccess: 'Votre commande a été envoyée en cuisine ! Le serveur arrive.',
        placeOrder: 'Confirmer la commande'
      }
    },
    quote: {
      title: 'Calculateur de Tarif de Projet',
      subtitle: 'Obtenez une estimation de budget instantanée en quelques sélections.',
      calcTitle: 'Simulateur Budget',
      selectType: 'Type de Projet',
      selectFeatures: 'Fonctionnalités Requises',
      sliderTitle: 'Nombre d\'écrans / pages clés',
      features: {
        auth: 'Espace Membre / Authentification',
        payment: 'Paiement en ligne / Panier',
        admin: 'Dashboard Administrateur',
        multilingual: 'Traduction Multilingue',
        ai: 'Intégration d\'Intelligence Artificielle',
      },
      estimatedPrice: 'Budget Estimé',
      priceDisclaimer: 'Cette estimation est indicative et varie selon la complexité de vos exigences réelles.',
      sendDetails: 'Confirmer & Discuter',
      successMessage: 'Votre demande de devis a été formulée avec succès. Nous vous répondrons sous 12 heures !',
    },
    contact: {
      title: 'Prêt à propulser vos services ?',
      subtitle: 'Contactez notre agence. Nos ingénieurs et notre designer vous répondront très vite.',
      form: {
        name: 'Votre Nom complet',
        email: 'Votre Adresse Email',
        interest: 'Votre besoin principal (Site, Application, Logiciel, QR Menu)',
        message: 'Décrivez votre vision',
        placeholderName: 'Jean Dupont',
        placeholderEmail: 'jean@compagnie.com',
        placeholderMessage: 'Je recherche une agence pour créer un site haut de gamme avec son menu QR personnalisé et un logiciel interne...',
        send: 'Envoyer à l\'équipe',
        sending: 'Envoi en cours...',
        success: 'Votre message a bien été envoyé ! Notre équipe prend contact avec vous très rapidement.'
      },
      buttons: {
        instagram: 'Nous suivre sur Instagram',
        email: 'Nous écrire par Email',
        whatsapp: 'Discuter sur WhatsApp'
      }
    },
    footer: {
      description: 'Nous sommes une agence de développeurs chevronnés et de designers professionnels. Nous construisons des sites web, applications mobiles, logiciels performants et menus QR codes.',
      madeWith: 'Conçu avec passion par l\'agence',
      rights: 'Tous droits réservés, Devhouse Digital Premium.'
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      specialFeature: 'منيو QR للمطاعم',
      contact: 'اتصل بنا',
    },
    hero: {
      title: 'نحن وكالة رقمية متكاملة نضم نخبة من المبرمجين والمصممين المحترفين.',
      subtitle: 'نقوم بتصميم وتطوير مواقع الويب الفاخرة، تطبيقات الهواتف الذكية، البرمجيات المخصصة (Logiciels)، وأنظمة منيو الرمز المربع (QR Code) التفاعلية للمطاعم.',
      ctaQuote: 'احسب تسعير المشروع',
      ctaProjects: 'استعراض خدماتنا التقنية',
      ctaSocial: 'تابعنا على إنستغرام',
      badge: '✨ وكالة ويب، موبايل وتصميم رفيعة المستوى (فريق عمل)',
    },
    about: {
      title: 'فريق عمل متكامل وخبير',
      subtitle: 'نحن وكالة رقمية متميزة (لسنا فرداً مستقلاً يعمل بمفرده). يضم فريقنا مصممين مبدعين UI/UX ومبرمجين محترفين يتعاونون معاً لإخراج منتجاتك الرقمية بأعلى المعايير.',
      strengths: {
        custom: {
          title: 'تصاميم فريدة من مصممينا',
          desc: 'لا نعتمد أبداً على القوالب الجاهزة. يقوم مصمم الفريق برسم وتصميم واجهات مبتكرة ملهمة تنبض بهوية علامتك التجارية.'
        },
        performance: {
          title: 'المواقع والبرمجيات المتكاملة',
          desc: 'يقوم مبرمجو الوكالة بتحويل المخططات إلى تطبيقات ويب فائقة الأداء وبرمجيات (Logiciels) سريعة ومستقرة تماماً.'
        },
        responsive: {
          title: 'تجربة سريعة ومتجاوبة بالكامل',
          desc: 'نضمن أن تعمل جميع مخرجاتنا بأناقة وتجاوب تام (Responsive) على شاشات الهواتف، الأجهزة اللوحية، الكمبيوتر المحمول والمكتبي.'
        },
        maintenance: {
          title: 'دعم تقني متكامل وصيانة',
          desc: 'نرافقك دائماً عبر تقديم خدمات تحديث وحماية مستمرة لضمان بقاء أعمالك مستقرة وبلا انقطاع.'
        }
      }
    },
    services: {
      title: 'باقة الخدمات الرقمية المتكاملة والتصميم الجرافيكي',
      subtitle: 'نجمع بين الخبرة البرمجية والإبداع في التصميم الجرافيكي لتنفيذ كامل رؤيتكم باحترافية.',
      categories: {
        webDev: {
          title: 'مواقع ويب راقية ومتقدمة',
          desc: 'امنح شركتك حضوراً فخماً واحترافياً على الإنترنت يثق به العملاء.',
          items: ['مواقع تعريفية فاخرة', 'متاجر إلكترونية سريعة وجذابة', 'لوحات تحكم معقدة', 'مواقع ويب وحلول سحابية مخصصة']
        },
        appDev: {
          title: 'تطبيقات الهواتف والبرمجيات',
          desc: 'برمجيات متطورة (Logiciels) وحلول تقنية تلبي احتياجاتكم بدقة.',
          items: ['تطبيقات الهواتف الذكية iOS & Android', 'برمجيات أعمال خاصة ومخصصة', 'أنظمة الربط وواجهات الـ APIs والـ CRM', 'برمجة وتطوير برمجيات محددة وإدارية']
        },
        design: {
          title: 'تصميم جرافيكي وتجربة مستخدم',
          desc: 'لمسات فنية راقية تضمن هوية بصرية متميزة وتجربة مستخدم سهلة.',
          items: ['ابتكار الهوية البصرية والتصاميم الجرافيكية', 'تصميم واجهة وتجربة المستخدم UI/UX', 'نماذج تفاعلية عالية الدقة', 'إعادة تصميم الأنظمة والمواقع']
        },
        aiAutomation: {
          title: 'منيو الرمز المربع (QR Code)',
          desc: 'قائمة طعام تفاعلية عصرية للمطاعم تزيد المبيعات وتحسن الطلبات.',
          items: ['مسح فوري سريع وسهل', 'سلة مشتريات واحتساب الفاتورة فورياً', 'واجهة مستوحاة من المطاعم العالمية', 'حلول جاهزة وبسيطة لمطعمكم أو مقهاكم']
        },
        maintenance: {
          title: 'الدعم الفني والتحسين المستمر',
          desc: 'راحة بال تامة وأمان لأعمالك.',
          items: ['دعم فني وتواصل مستمر لضمان العمل', 'استضافات سحابية فائقة السرعة والأمان', 'نسخ احتياطي دوري آمن', 'خدمات تحسين محركات البحث SEO']
        }
      }
    },
    specialFeature: {
      title: 'قائمة طعام تفاعلية بالرمز المربع QR للمطاعم',
      badge: '⚡ حلول جاهزة وفورية مريحة',
      desc1: 'حل ذكي وعصري: يمسح العميل الرمز المربع (QR) ليستعرض كامل المنيو فوراً على هاتفه، دون الحاجة لقراءة قوائم الطعام الورقية التقليدية.',
      desc2: 'تبقى لائحة الأطباق محفوظة ومتاحة دائماً في هاتف الزبون للرجوع إليها في أي وقت. تجربة صحية، سريعة، وصديقة للبيئة تُلبي تطلعات زواركم بدقة.',
      scanMe: 'امسح الرمز أو انقر على الهاتف لتجربة المنيو التفاعلي مباشرة',
      restaurantDemo: {
        title: 'بسترو النجوم الراقية',
        tagline: 'تجربة عصرية لتناول الطعام الفاخر',
        categories: {
          starters: 'المقبلات والشوربات',
          mains: 'الأطباق الرئيسية',
          desserts: 'الحلويات الفاخرة',
          drinks: 'المشروبات المنعشة'
        },
        dishes: {
          salad: { name: 'سلطة الحديقة النضرة', desc: 'مزيج من الخضار العضوية المقرمشة والأعشاب النادرة مع تتبيلة الحمضيات الفاخرة.' },
          burger: { name: 'البرجر الفاخر المميز', desc: 'لحم بقري مشوي مع جبن الشيدر العتيق، بصل مكرمل وصلصة سرية خاصة بنا.' },
          steak: { name: 'سلمون بري مشوي', desc: 'يقدم مع الأرز الأرجواني الملكي، خضروات الموسم وبيوريه ليمون اليوزو المذهل.' },
          lava: { name: 'فوندان الشوكولاتة الساخنة', desc: 'شوكولاتة داكنة منتقاة 75% مع قلب دافئ يذوب بالفم، وكرة من آيس كريم فانيليا بوربون.' },
          lemonade: { name: 'ليموناد الكركديه والنعناع', desc: 'مشروب بارد ومنعش محضر يدوياً من أزهار الكركديه العضوية وأوراق النعناع الطازجة.' }
        },
        addToCart: 'أضف للطلب',
        added: 'تمت الإضافة !',
        total: 'إجمالي حساب طاولتكم',
        paymentSuccess: 'تم إرسال طلبكم للطهي في المطبخ بنجاح! نأمل لكم جلسة ممتعة.',
        placeOrder: 'تأكيد وإرسال الطلب'
      }
    },
    quote: {
      title: 'احتساب الميزانية التقريبية للمشروع',
      subtitle: 'احصل على تسعير فوري تقريبي لمشروعك الرقمي من خلال تحديد الخيارات المناسبة لك.',
      calcTitle: 'آلة حاسبة التسعير الفوري',
      selectType: 'نوع المشروع المطلوب',
      selectFeatures: 'المميزات والخصائص اللازمة',
      sliderTitle: 'عدد الصفحات والشاشات الرئيسية المتوقعة',
      features: {
        auth: 'تسجيل دخول وأعضاء / نظام حماية',
        payment: 'دفع إلكتروني مباشر وبوابة شراء',
        admin: 'لوحة إدارة ومراقبة النظام',
        multilingual: 'دعم لغات متعددة (مترجم)',
        ai: 'ربط بنظم الذكاء الاصطناعي الحديثة',
      },
      estimatedPrice: 'الميزانية التقديرية المقترحة',
      priceDisclaimer: 'هذه الحسبة تقديرية أولية وتتغير بناءً على الشروط والتفاصيل الفنية الدقيقة لمشروعكم اللاحقة.',
      sendDetails: 'أرسل تفاصيل طلبي للمناقشة',
      successMessage: 'تم تسجيل تفاصيل طلب التسعير المبدئي بنجاح! سنتواصل معكم لمناقشته عبر البريد في أقل من 12 ساعة.',
    },
    contact: {
      title: 'هل تريد بدء مشروع متميز ؟',
      subtitle: 'تواصل مع وكالتنا الآن، وسيرد مهندسو ومصممو فريقنا لتنسيق خطتكم التقنية.',
      form: {
        name: 'الاسم الكامل الخاص بكم',
        email: 'عنوان بريدكم الإلكتروني',
        interest: 'ما هو هدف مشروعك الرقمي الأساسي؟',
        message: 'حدثنا عن رؤيتك والمميزات التي تفكر بها',
        placeholderName: 'محمد أحمد',
        placeholderEmail: 'mohamed@yourcompany.com',
        placeholderMessage: 'أرغب في تصميم وبرمجية متكاملة لشركتي تفيد في تنظيم وإدارة العملاء مع منيو QR وتطبيق متجاوب...',
        send: 'إرسال لفرقة العمل',
        sending: 'جاري الإرسال والتحقق...',
        success: 'شكراً لكم! تم إرسال رسالتكم بنجاح وسرور، وسيقوم أحد مهندسينا بالتواصل معكم في أقرب وقت متاح.'
      },
      buttons: {
        instagram: 'تابعنا على إنستغرام لجديدنا',
        email: 'أرسل بريداً إلكترونياً مباشرة',
        whatsapp: 'دردش معنا فوراً عبر واتساب'
      }
    },
    footer: {
      description: 'نحن وكالة رقمية راقية نضم مبرمجين ومصممين محترفين. نصمم ونطور مواقع إنترنت، تطبيقات موبايل، برمجيات مخصصة (Logiciels) وقوائم طعام تفاعلية.',
      madeWith: 'صُنع بكل حب وشغف من فريق عمل الوكالة',
      rights: 'جميع الحقوق محفوظة، وكالة Devhouse الرقمية الفاخرة.'
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'Why Us',
      services: 'Services',
      specialFeature: 'QR Solution',
      contact: 'Contact',
    },
    hero: {
      title: 'We are an elite digital agency with professional developers and designers on our team.',
      subtitle: 'Our squad designs and engineers high-end websites, mobile applications, custom software (logiciels), and interactive QR code menus for restaurants.',
      ctaQuote: 'Estimate a Project',
      ctaProjects: 'Our Tech Capabilities',
      ctaSocial: 'Get in Touch on Instagram',
      badge: '✨ Premium Web, Mobile & Design Agency (Team)',
    },
    about: {
      title: 'Elite Web & Design Agency',
      subtitle: 'We are a digital agency composed of professional developers and creative designers.',
      strengths: {
        custom: {
          title: 'Custom UI/UX Designers',
          desc: 'Zero generic templates. Our professional designers build sleek, tailored, accessible interfaces matching your brand\'s high-end appeal.'
        },
        performance: {
          title: 'Robust Software & Web Apps',
          desc: 'Our developers assemble fluid, secure, fast websites and business software tailored specifically for your operational targets.'
        },
        responsive: {
          title: 'Bespoke Responsive Layouts',
          desc: 'Engineered carefully to display beautifully across all modern viewports: smartphones, tablets, laptops, and wide monitors.'
        },
        maintenance: {
          title: 'Ongoing Technical Care',
          desc: 'Continuous status updates, daily operations monitoring, and priority technical assistance right when you need it.'
        }
      }
    },
    services: {
      title: 'Complete Engineering & Graphic Design',
      subtitle: 'Expertise in both technical development and graphic design. From concept to sublime aesthetic, our team handles everything.',
      categories: {
        webDev: {
          title: 'High-Fidelity Websites',
          desc: 'Stunning premium web pages customized fully to attract customers.',
          items: ['Headless visual corporate vitrines', 'Fluid and fast e-commerce stores', 'Analytical client control dashboards', 'Modular SaaS portal interfaces']
        },
        appDev: {
          title: 'Custom Mobile Apps & Logiciels',
          desc: 'Fully tailored code systems running reliably on any device or OS.',
          items: ['Native iOS & Android mobile clients', 'Tailored internal business software', 'Custom data management software (logiciels)', 'Proprietary dashboards and system managers']
        },
        design: {
          title: 'Graphic Design & UI/UX Artistry',
          desc: 'Refined aesthetics, from visual identity to exceptional ergonomics.',
          items: ['Graphic design and visual identity', 'Complete UI & UX Design', 'Interactive prototyping', 'Digital media assets design']
        },
        aiAutomation: {
          title: 'Restaurant QR Code Products',
          desc: 'Interactive touch-free menus built beautifully for fast-paced modern dining.',
          items: ['Instant responsive smartphone client', 'Fluid add-to-cart & pricing calculation', 'Interactive items details and transitions', 'Engineered to drive up restaurant tickets']
        },
        maintenance: {
          title: 'Technical Support & Operations',
          desc: 'Full security, optimization, and software maintenance services.',
          items: ['Active priority tech desk assistance', 'High-availability global cloud hosting', 'Secure daily database backups', 'Continual speed optimizations and SEO']
        }
      }
    },
    specialFeature: {
      title: 'Interactive QR Code Restaurant Menu',
      badge: '⚡ Ready-to-go Solution',
      desc1: 'A fast, modern solution: the customer scans the QR code and instantly views the entire menu on their phone, without needing a physical paper menu.',
      desc2: 'The menu stays on the customer\'s smartphone for them to check at any time. It\'s hygienic, eco-friendly, fast, and fully customizable based on your brand\'s vision.',
      scanMe: 'Scan or click the smartphone mockup to trigger actions live',
      restaurantDemo: {
        title: 'The Constellation Bistro',
        tagline: 'Modern High-End Culinary Experience',
        categories: {
          starters: 'Appetizers',
          mains: 'Main Course',
          desserts: 'Desserts',
          drinks: 'Fresh Drinks'
        },
        dishes: {
          salad: { name: 'Botanical Mezze Salad', desc: 'Organic seasonal greens, rare microherbs, and dynamic citrus reduction vinaigrette.' },
          burger: { name: 'The Signature Truffle Burger', desc: 'Flame-grilled prime Wagyu beef, sharp-aged cheddar, caramelized shallots, and custom house sauce.' },
          steak: { name: 'Atlantic Wild-Caught Salmon', desc: 'Emperor black rice, seasonal wild roots, and fragrant Japanese yuzu infusion.' },
          lava: { name: 'Sacred Cocoa Lava Cake', desc: 'Molten dark chocolate heart from organic Ecuadorian beans, paired with vanilla orchid gelato.' },
          lemonade: { name: 'Fresh Hibiscus & Mint Seltzer', desc: 'Cold craft infusion of organic hibiscus petals, cooling sweet mint, and carbonated spring water.' }
        },
        addToCart: 'Add to Cart',
        added: 'Added!',
        total: 'Your table total',
        paymentSuccess: 'Order successfully sent to kitchen! A host will arrive with your appetizer soon.',
        placeOrder: 'Confirm and Send Order'
      }
    },
    quote: {
      title: 'Instant Project Cost Estimator',
      subtitle: 'Get a precise baseline budget calculation for your digital concept with ease.',
      calcTitle: 'Budget Calculator',
      selectType: 'Project Category',
      selectFeatures: 'Key Dynamic Operations',
      sliderTitle: 'Estimated Core Screens / Pages',
      features: {
        auth: 'Secure Members Portal & Profiles',
        payment: 'Checkout Flows & Cart Systems',
        admin: 'Analytic Controls / Team Dashboards',
        multilingual: 'Global Multi-Language Localization',
        ai: 'Integrated AI Engine & Chatbot Agents',
      },
      estimatedPrice: 'Estimated Cost',
      priceDisclaimer: 'This quotation represents a baseline estimate. Accurate tailored pricing is calculated after direct engineering scoping.',
      sendDetails: 'Submit Project Details for Review',
      successMessage: 'Your estimated project overview has been received! Our agency will correspond with a technical roadmap in under 12 hours.',
    },
    contact: {
      title: 'Let\'s create something remarkable',
      subtitle: 'Get in touch with our agency today. Our designers and engineers will craft your perfect solution.',
      form: {
        name: 'Your Full Name',
        email: 'Direct Email Address',
        interest: 'What are you aiming to design and develop?',
        message: 'Share your vision and timelines',
        placeholderName: 'John Doe',
        placeholderEmail: 'john@youragency.com',
        placeholderMessage: 'I am looking to build a multi-platform app for our service, paired with an elegant restaurant QR menu and a backoffice logiciel...',
        send: 'Send to our team',
        sending: 'Processing Transmission...',
        success: 'Your request has been successfully transmitted. Our design and dev teams are reviewing it now and will follow up shortly!'
      },
      buttons: {
        instagram: 'Explore Agency Instagram',
        email: 'Direct Email Message',
        whatsapp: 'Instant WhatsApp Chat'
      }
    },
    footer: {
      description: 'We are a premier digital agency consisting of expert developers and professional designers. We deliver top-tier websites, mobile applications, customized logiciels, and restaurant QR menu solutions.',
      madeWith: 'Concocted with immense passion by the agency',
      rights: 'All rights reserved, Devhouse Digital.'
    }
  }
};
