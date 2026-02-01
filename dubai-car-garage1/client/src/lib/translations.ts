/*
 * Translations for Arabic and English
 * Used with LanguageContext for bilingual support
 */

export type Language = "ar" | "en";

export const translations = {
  // Header & Navigation
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    services: { ar: "خدماتنا", en: "Services" },
    about: { ar: "من نحن", en: "About Us" },
    whyUs: { ar: "لماذا نحن", en: "Why Us" },
    contact: { ar: "تواصل معنا", en: "Contact" },
    bookNow: { ar: "احجز موعدك الآن", en: "Book Now" },
  },

  // Top Bar
  topBar: {
    location: { ar: "دبي، الإمارات العربية المتحدة", en: "Dubai, UAE" },
    workingHours: { ar: "السبت - الخميس: 8:00 ص - 8:00 م", en: "Sat - Thu: 8:00 AM - 8:00 PM" },
  },

  // Hero Section
  hero: {
    badge: { ar: "أفضل كراج في دبي", en: "Best Garage in Dubai" },
    title1: { ar: "خدمات احترافية", en: "Professional Services" },
    title2: { ar: "لإصلاح وصيانة", en: "For Repair &" },
    title3: { ar: "سيارتك", en: "Maintenance" },
    description: {
      ar: "نقدم لك أفضل خدمات صيانة وإصلاح السيارات في دبي بأيدي فريق من الخبراء المحترفين وباستخدام أحدث المعدات والتقنيات.",
      en: "We provide the best car maintenance and repair services in Dubai with a team of professional experts using the latest equipment and technologies.",
    },
    cta1: { ar: "احجز موعدك الآن", en: "Book Now" },
    cta2: { ar: "تعرف على خدماتنا", en: "Our Services" },
    scrollDown: { ar: "اكتشف المزيد", en: "Discover More" },
  },

  // Hero Features
  heroFeatures: {
    experts: { ar: "فنيون محترفون", en: "Expert Technicians" },
    expertsDesc: { ar: "خبرة تزيد عن 15 عاماً", en: "15+ years experience" },
    quality: { ar: "ضمان الجودة", en: "Quality Guarantee" },
    qualityDesc: { ar: "ضمان على جميع الخدمات", en: "Warranty on all services" },
    fast: { ar: "خدمة سريعة", en: "Fast Service" },
    fastDesc: { ar: "إنجاز في أسرع وقت", en: "Quick turnaround" },
  },

  // Services Section
  services: {
    subtitle: { ar: "خدماتنا المتميزة", en: "Our Premium Services" },
    title1: { ar: "نقدم لك ", en: "We Offer " },
    title2: { ar: "أفضل الخدمات", en: "The Best Services" },
    description: {
      ar: "نوفر مجموعة شاملة من خدمات صيانة وإصلاح السيارات لتلبية جميع احتياجاتك",
      en: "We provide a comprehensive range of car maintenance and repair services to meet all your needs",
    },
  },

  // Service Items
  serviceItems: {
    engine: {
      title: { ar: "صيانة المحركات", en: "Engine Maintenance" },
      desc: {
        ar: "صيانة شاملة لجميع أنواع المحركات مع استخدام قطع غيار أصلية وضمان على جميع الأعمال.",
        en: "Comprehensive maintenance for all engine types using genuine parts with warranty on all work.",
      },
    },
    body: {
      title: { ar: "السمكرة والدهان", en: "Body & Paint" },
      desc: {
        ar: "خدمات سمكرة ودهان احترافية باستخدام أحدث تقنيات الطلاء وغرف الرش المتطورة.",
        en: "Professional body and paint services using the latest painting technologies and advanced spray booths.",
      },
    },
    diagnostic: {
      title: { ar: "فحص الكمبيوتر", en: "Computer Diagnostics" },
      desc: {
        ar: "تشخيص إلكتروني متقدم لكشف جميع الأعطال باستخدام أحدث أجهزة الفحص.",
        en: "Advanced electronic diagnostics to detect all faults using the latest scanning equipment.",
      },
    },
    oil: {
      title: { ar: "تغيير الزيوت", en: "Oil Change" },
      desc: {
        ar: "تغيير زيوت المحرك والفلاتر باستخدام أفضل أنواع الزيوت المعتمدة.",
        en: "Engine oil and filter change using the best certified oils.",
      },
    },
    transmission: {
      title: { ar: "صيانة الجير", en: "Transmission Service" },
      desc: {
        ar: "إصلاح وصيانة ناقل الحركة الأوتوماتيكي والعادي بأيدي خبراء متخصصين.",
        en: "Repair and maintenance of automatic and manual transmissions by specialized experts.",
      },
    },
    electrical: {
      title: { ar: "الكهرباء والبطاريات", en: "Electrical & Batteries" },
      desc: {
        ar: "فحص وإصلاح جميع مشاكل الكهرباء وتركيب البطاريات الأصلية.",
        en: "Inspection and repair of all electrical issues and installation of genuine batteries.",
      },
    },
    ac: {
      title: { ar: "تكييف السيارة", en: "AC Service" },
      desc: {
        ar: "صيانة وإصلاح أنظمة التكييف وإعادة تعبئة غاز الفريون.",
        en: "Maintenance and repair of AC systems and freon gas refilling.",
      },
    },
    tires: {
      title: { ar: "الإطارات والفرامل", en: "Tires & Brakes" },
      desc: {
        ar: "تبديل وموازنة الإطارات وصيانة نظام الفرامل بالكامل.",
        en: "Tire replacement and balancing, and complete brake system maintenance.",
      },
    },
  },

  // About Section
  about: {
    subtitle: { ar: "من نحن", en: "About Us" },
    title1: { ar: "كراج دبي للسيارات", en: "Dubai Car Garage" },
    title2: { ar: "شريكك الموثوق", en: "Your Trusted Partner" },
    para1: {
      ar: "منذ أكثر من 15 عاماً، نقدم في كراج دبي للسيارات خدمات صيانة وإصلاح احترافية لجميع أنواع السيارات. نفخر بفريقنا المكون من أكثر من 50 فنياً محترفاً مدربين على أعلى المستويات.",
      en: "For over 15 years, Dubai Car Garage has been providing professional maintenance and repair services for all types of vehicles. We are proud of our team of over 50 professional technicians trained to the highest standards.",
    },
    para2: {
      ar: "نستخدم أحدث المعدات والتقنيات في مجال صيانة السيارات، ونلتزم باستخدام قطع الغيار الأصلية لضمان أفضل أداء لسيارتك. رضا عملائنا هو أولويتنا القصوى، ولذلك نقدم ضماناً على جميع خدماتنا.",
      en: "We use the latest equipment and technologies in car maintenance, and we are committed to using genuine spare parts to ensure the best performance for your car. Customer satisfaction is our top priority, which is why we offer a warranty on all our services.",
    },
  },

  // Stats
  stats: {
    years: { ar: "سنوات خبرة", en: "Years Experience" },
    technicians: { ar: "فني محترف", en: "Expert Technicians" },
    cars: { ar: "سيارة تم صيانتها", en: "Cars Serviced" },
    satisfaction: { ar: "رضا العملاء", en: "Customer Satisfaction" },
    excellence: { ar: "سنوات من التميز", en: "Years of Excellence" },
  },

  // Why Us Section
  whyUs: {
    subtitle: { ar: "لماذا تختارنا", en: "Why Choose Us" },
    title1: { ar: "مميزات تجعلنا ", en: "Features That Make Us " },
    title2: { ar: "الخيار الأول", en: "The First Choice" },
    description: {
      ar: "نسعى دائماً لتقديم أفضل تجربة لعملائنا من خلال التميز في كل جانب من جوانب خدماتنا",
      en: "We always strive to provide the best experience for our customers through excellence in every aspect of our services",
    },
    ctaTitle1: { ar: "هل تحتاج إلى ", en: "Need Your Car " },
    ctaTitle2: { ar: "صيانة سيارتك؟", en: "Serviced?" },
    ctaDesc: {
      ar: "تواصل معنا الآن للحصول على استشارة مجانية وعرض سعر تنافسي",
      en: "Contact us now for a free consultation and competitive quote",
    },
  },

  // Why Us Reasons
  reasons: {
    certified: {
      title: { ar: "فنيون معتمدون", en: "Certified Technicians" },
      desc: {
        ar: "فريقنا مكون من فنيين معتمدين ومدربين على أحدث تقنيات صيانة السيارات من أكبر الشركات العالمية.",
        en: "Our team consists of certified technicians trained in the latest car maintenance technologies from major global companies.",
      },
    },
    warranty: {
      title: { ar: "ضمان شامل", en: "Comprehensive Warranty" },
      desc: {
        ar: "نقدم ضماناً شاملاً على جميع أعمال الصيانة والإصلاح، مما يمنحك راحة البال الكاملة.",
        en: "We offer a comprehensive warranty on all maintenance and repair work, giving you complete peace of mind.",
      },
    },
    speed: {
      title: { ar: "سرعة الإنجاز", en: "Fast Turnaround" },
      desc: {
        ar: "نحترم وقتك الثمين، لذلك نلتزم بإنجاز جميع الأعمال في أسرع وقت ممكن دون التضحية بالجودة.",
        en: "We respect your valuable time, so we commit to completing all work as quickly as possible without sacrificing quality.",
      },
    },
    prices: {
      title: { ar: "أسعار تنافسية", en: "Competitive Prices" },
      desc: {
        ar: "نقدم أسعاراً تنافسية وشفافة بدون أي رسوم مخفية، مع إمكانية الحصول على عرض سعر مجاني.",
        en: "We offer competitive and transparent prices with no hidden fees, with the option to get a free quote.",
      },
    },
    support: {
      title: { ar: "خدمة عملاء متميزة", en: "Excellent Customer Service" },
      desc: {
        ar: "فريق خدمة العملاء متاح للرد على استفساراتكم ومساعدتكم طوال أيام الأسبوع.",
        en: "Our customer service team is available to answer your inquiries and assist you throughout the week.",
      },
    },
    location: {
      title: { ar: "موقع مميز", en: "Prime Location" },
      desc: {
        ar: "موقعنا في قلب دبي يسهل الوصول إلينا من جميع أنحاء الإمارة مع توفر مواقف سيارات واسعة.",
        en: "Our location in the heart of Dubai makes it easy to reach us from all over the emirate with ample parking available.",
      },
    },
  },

  // Contact Section
  contact: {
    subtitle: { ar: "تواصل معنا", en: "Contact Us" },
    title1: { ar: "نحن هنا ", en: "We Are Here " },
    title2: { ar: "لمساعدتك", en: "To Help You" },
    description: {
      ar: "تواصل معنا للحصول على استشارة مجانية أو لحجز موعد صيانة سيارتك",
      en: "Contact us for a free consultation or to book a maintenance appointment for your car",
    },
    formTitle: { ar: "أرسل لنا رسالة", en: "Send Us a Message" },
    name: { ar: "الاسم الكامل", en: "Full Name" },
    namePlaceholder: { ar: "أدخل اسمك", en: "Enter your name" },
    phone: { ar: "رقم الهاتف", en: "Phone Number" },
    email: { ar: "البريد الإلكتروني", en: "Email" },
    carType: { ar: "نوع السيارة", en: "Car Type" },
    carTypePlaceholder: { ar: "مثال: تويوتا كامري 2023", en: "e.g., Toyota Camry 2023" },
    message: { ar: "رسالتك", en: "Your Message" },
    messagePlaceholder: { ar: "اكتب تفاصيل طلبك أو استفسارك...", en: "Write your request or inquiry details..." },
    submit: { ar: "إرسال الرسالة", en: "Send Message" },
    submitting: { ar: "جاري الإرسال...", en: "Sending..." },
    successMessage: { ar: "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.", en: "Your message has been sent successfully! We will contact you soon." },
  },

  // Contact Info
  contactInfo: {
    callUs: { ar: "اتصل بنا", en: "Call Us" },
    emailUs: { ar: "البريد الإلكتروني", en: "Email" },
    address: { ar: "العنوان", en: "Address" },
    addressLine1: { ar: "شارع الشيخ زايد", en: "Sheikh Zayed Road" },
    addressLine2: { ar: "دبي، الإمارات العربية المتحدة", en: "Dubai, UAE" },
    workingHours: { ar: "ساعات العمل", en: "Working Hours" },
    workingHoursLine1: { ar: "السبت - الخميس: 8:00 ص - 8:00 م", en: "Sat - Thu: 8:00 AM - 8:00 PM" },
    workingHoursLine2: { ar: "الجمعة: مغلق", en: "Friday: Closed" },
    followUs: { ar: "تابعنا على", en: "Follow Us" },
    whatsapp: { ar: "تواصل عبر واتساب", en: "Chat on WhatsApp" },
    whatsappDesc: { ar: "رد فوري على استفساراتك", en: "Instant reply to your inquiries" },
  },

  // Footer
  footer: {
    description: {
      ar: "كراج دبي للسيارات - شريكك الموثوق لصيانة وإصلاح جميع أنواع السيارات في دبي. نقدم خدمات احترافية بأيدي خبراء متخصصين.",
      en: "Dubai Car Garage - Your trusted partner for maintenance and repair of all types of cars in Dubai. We provide professional services by specialized experts.",
    },
    quickLinks: { ar: "روابط سريعة", en: "Quick Links" },
    ourServices: { ar: "خدماتنا", en: "Our Services" },
    contactUs: { ar: "تواصل معنا", en: "Contact Us" },
    copyright: { ar: "كراج دبي للسيارات. جميع الحقوق محفوظة.", en: "Dubai Car Garage. All rights reserved." },
    seoText: {
      ar: "صيانة سيارات في دبي | إصلاح سيارات | كراج سيارات دبي",
      en: "Car Maintenance in Dubai | Car Repair | Dubai Car Garage",
    },
  },

  // Language
  language: {
    ar: "العربية",
    en: "English",
  },
};

export type TranslationKey = keyof typeof translations;
