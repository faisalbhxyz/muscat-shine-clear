export type FaqItem = { question: string; answer: string };
export type StepItem = { step: string; title: string; text: string };
export type WhyItem = { title: string; text: string };

export type Dictionary = {
  nav: {
    home: string;
    about: string;
    services: string;
    blog: string;
    appointment: string;
    faqs: string;
    contact: string;
    getStarted: string;
    whatsapp: string;
    openMenu: string;
    closeMenu: string;
    primaryNav: string;
    mobileNav: string;
  };
  lang: {
    english: string;
    arabic: string;
    switchLanguage: string;
    en: string;
    ar: string;
  };
  common: {
    home: string;
    learnMore: string;
    readMore: string;
    bookAppointment: string;
    bookOnWhatsapp: string;
    exploreAll: string;
    viewDetails: string;
    needHelp: string;
    call: string;
    whatsappUs: string;
    messageWhatsapp: string;
    ownersReply: string;
    readMoreReviews: string;
    breadcrumb: string;
  };
  site: {
    tagline: string;
    hoursNote: string;
    address: string;
    footerBlurb: string;
    footerExplore: string;
    footerServices: string;
    footerContact: string;
    footerWorkingTime: string;
    footerCopyright: string;
    copyrightServing: string;
    notListed: string;
    messageWhatsappCover: string;
  };
  hero: {
    title: string;
    titleAccent: string;
    titleEnd: string;
    lead: string;
    ctaPrimary: string;
    imageAlt: string;
  };
  aboutPreview: {
    eyebrow: string;
    /** Use `{underline}` around the word to underline, and `{year}` for founded year */
    title: string;
    lead: string;
    residential: string;
    commercial: string;
    yearsLabel: string;
    cta: string;
  };
  purpose: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    lead: string;
    feature1Title: string;
    feature1Text: string;
    feature2Title: string;
    feature2Text: string;
    feature3Title: string;
    feature3Text: string;
  };
  featured: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    viewDetails: string;
    servicesLabel: string;
    showcaseEyebrow: string;
    showcaseTitleBefore: string;
    showcaseTitleAccent: string;
    showcaseTitleAfter: string;
    showcaseLead: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    lead: string;
    cta: string;
    steps: StepItem[];
  };
  excellence: {
    title: string;
    callLabel: string;
    points: string[];
    steps: StepItem[];
  };
  testimonials: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    grade: string;
    basedOn: string;
    reviewsWord: string;
  };
  areas: {
    eyebrow: string;
    title: string;
    lead: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    viewAll: string;
  };
  cta: {
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    bookOnline: string;
  };
  floating: {
    call: string;
    whatsapp: string;
  };
  reels: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    prev: string;
    next: string;
    close: string;
    play: string;
    watchMore: string;
  };
  whyChoose: WhyItem[];
  faqsList: FaqItem[];
  pages: {
    about: {
      metaTitle: string;
      metaDesc: string;
      eyebrow: string;
      title: string;
      lead: string;
      h2: string;
      p1: string;
      p2: string;
      check1: string;
      check2: string;
      check3: string;
      check4: string;
      whyEyebrow: string;
      whyTitle: string;
      whyTitleBefore: string;
      whyTitleAccent: string;
      whyLead: string;
      stepsEyebrow: string;
      stepsTitleBefore: string;
      stepsTitleAccent: string;
      stepsTitleAfter: string;
      stepsH2: string;
      stepsP: string;
    };
    services: {
      metaTitle: string;
      metaDesc: string;
      eyebrow: string;
      title: string;
      lead: string;
      previewEyebrow: string;
      previewTitle: string;
      previewLead: string;
    };
    appointment: {
      metaTitle: string;
      metaDesc: string;
      eyebrow: string;
      title: string;
      lead: string;
      call: string;
      whatsapp: string;
      workingHours: string;
      serviceArea: string;
    };
    contact: {
      metaTitle: string;
      metaDesc: string;
      eyebrow: string;
      title: string;
      lead: string;
      call: string;
      whatsapp: string;
      location: string;
      openMaps: string;
      workingTime: string;
      social: string;
      chatWhatsapp: string;
    };
    faqs: {
      metaTitle: string;
      metaDesc: string;
      eyebrow: string;
      title: string;
      lead: string;
    };
    blog: {
      metaTitle: string;
      metaDesc: string;
      eyebrow: string;
      title: string;
      lead: string;
      readArticle: string;
      minRead: string;
      publishedOn: string;
      relatedService: string;
      bookCta: string;
      moreArticles: string;
    };
    serviceDetail: {
      eyebrow: string;
      covers: string;
      benefits: string;
      includes: string;
      requestAppointment: string;
      bookWhatsapp: string;
    };
  };
  form: {
    fullName: string;
    phone: string;
    service: string;
    preferredDate: string;
    message: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    selectService: string;
    messagePlaceholder: string;
    sendWhatsapp: string;
    callPhone: string;
    openingWa: string;
    confirmNote: string;
    waGreeting: string;
    waBookLine: string;
    waName: string;
    waPhone: string;
    waService: string;
    waDate: string;
    waFlexible: string;
    waDetails: string;
  };
};
