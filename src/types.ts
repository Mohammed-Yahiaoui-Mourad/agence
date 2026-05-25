export type Language = 'fr' | 'ar' | 'en';

export interface TranslationSet {
  nav: {
    home: string;
    about: string;
    services: string;
    specialFeature: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaQuote: string;
    ctaProjects: string;
    ctaSocial: string;
    badge: string;
  };
  about: {
    title: string;
    subtitle: string;
    strengths: {
      custom: { title: string; desc: string };
      performance: { title: string; desc: string };
      responsive: { title: string; desc: string };
      maintenance: { title: string; desc: string };
    };
  };
  services: {
    title: string;
    subtitle: string;
    categories: {
      webDev: {
        title: string;
        desc: string;
        items: string[];
      };
      appDev: {
        title: string;
        desc: string;
        items: string[];
      };
      design: {
        title: string;
        desc: string;
        items: string[];
      };
      aiAutomation: {
        title: string;
        desc: string;
        items: string[];
      };
      maintenance: {
        title: string;
        desc: string;
        items: string[];
      };
    };
  };
  specialFeature: {
    title: string;
    badge: string;
    desc1: string;
    desc2: string;
    scanMe: string;
    restaurantDemo: {
      title: string;
      tagline: string;
      categories: {
        starters: string;
        mains: string;
        desserts: string;
        drinks: string;
      };
      dishes: {
        salad: { name: string; desc: string };
        burger: { name: string; desc: string };
        steak: { name: string; desc: string };
        lava: { name: string; desc: string };
        lemonade: { name: string; desc: string };
      };
      addToCart: string;
      added: string;
      total: string;
      paymentSuccess: string;
      placeOrder: string;
    };
  };

  quote: {
    title: string;
    subtitle: string;
    calcTitle: string;
    selectType: string;
    selectFeatures: string;
    sliderTitle: string;
    features: {
      auth: string;
      payment: string;
      admin: string;
      multilingual: string;
      ai: string;
    };
    estimatedPrice: string;
    priceDisclaimer: string;
    sendDetails: string;
    successMessage: string;
  };

  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      interest: string;
      message: string;
      placeholderName: string;
      placeholderEmail: string;
      placeholderMessage: string;
      send: string;
      sending: string;
      success: string;
    };
    buttons: {
      instagram: string;
      email: string;
      whatsapp: string;
    };
  };
  footer: {
    description: string;
    madeWith: string;
    rights: string;
  };
}
