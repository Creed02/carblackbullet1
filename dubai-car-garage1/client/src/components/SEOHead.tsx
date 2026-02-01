/*
 * SEO Component with Schema.org structured data for Local Business
 * This helps with Google Business Profile integration and local search rankings
 */

import { useEffect } from "react";

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "name": "كراج دبي للسيارات",
  "alternateName": "Dubai Car Garage",
  "description": "كراج دبي للسيارات - أفضل خدمات إصلاح وصيانة السيارات في دبي، الإمارات. فريق محترف، أحدث المعدات، وأسعار تنافسية.",
  "url": "https://dubaigarage.ae",
  "telephone": "+971501234567",
  "email": "info@dubaigarage.ae",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "شارع الشيخ زايد",
    "addressLocality": "دبي",
    "addressRegion": "دبي",
    "addressCountry": "AE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "25.2048",
    "longitude": "55.2708"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      "opens": "08:00",
      "closes": "20:00"
    }
  ],
  "priceRange": "$$",
  "image": "https://dubaigarage.ae/images/hero-garage.jpg",
  "sameAs": [
    "https://www.facebook.com/dubaigarage",
    "https://www.instagram.com/dubaigarage"
  ],
  "areaServed": {
    "@type": "City",
    "name": "Dubai"
  },
  "serviceArea": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": "25.2048",
      "longitude": "55.2708"
    },
    "geoRadius": "50000"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "خدمات صيانة السيارات",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "صيانة المحركات",
          "description": "صيانة شاملة لجميع أنواع المحركات مع استخدام قطع غيار أصلية"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "السمكرة والدهان",
          "description": "خدمات سمكرة ودهان احترافية باستخدام أحدث تقنيات الطلاء"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "فحص الكمبيوتر",
          "description": "تشخيص إلكتروني متقدم لكشف جميع الأعطال"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "تغيير الزيوت",
          "description": "تغيير زيوت المحرك والفلاتر باستخدام أفضل أنواع الزيوت"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "صيانة الجير",
          "description": "إصلاح وصيانة ناقل الحركة الأوتوماتيكي والعادي"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "الكهرباء والبطاريات",
          "description": "فحص وإصلاح جميع مشاكل الكهرباء وتركيب البطاريات"
        }
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "250"
  }
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "كراج دبي للسيارات",
  "alternateName": "Dubai Car Garage",
  "url": "https://dubaigarage.ae",
  "logo": "https://dubaigarage.ae/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+971501234567",
    "contactType": "customer service",
    "availableLanguage": ["Arabic", "English"]
  }
};

export default function SEOHead() {
  useEffect(() => {
    // Add structured data scripts
    const businessScript = document.createElement("script");
    businessScript.type = "application/ld+json";
    businessScript.text = JSON.stringify(businessSchema);
    businessScript.id = "business-schema";
    document.head.appendChild(businessScript);

    const orgScript = document.createElement("script");
    orgScript.type = "application/ld+json";
    orgScript.text = JSON.stringify(organizationSchema);
    orgScript.id = "organization-schema";
    document.head.appendChild(orgScript);

    return () => {
      const existingBusinessScript = document.getElementById("business-schema");
      const existingOrgScript = document.getElementById("organization-schema");
      if (existingBusinessScript) existingBusinessScript.remove();
      if (existingOrgScript) existingOrgScript.remove();
    };
  }, []);

  return null;
}
