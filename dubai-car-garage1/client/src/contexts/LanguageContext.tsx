/*
 * Language Context for Arabic/English bilingual support
 * Manages language state and provides translation helper
 */

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Language, translations } from "@/lib/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (section: string, key: string, subKey?: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: Language;
}

export function LanguageProvider({ children, defaultLanguage = "ar" }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(() => {
    // Check localStorage for saved preference
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("language") as Language;
      if (saved === "ar" || saved === "en") {
        return saved;
      }
    }
    return defaultLanguage;
  });

  const isRTL = language === "ar";

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem("language", language);
    
    // Update document direction and lang
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === "ar" ? "en" : "ar"));
  };

  // Translation helper function with support for nested keys
  const t = (section: string, key: string, subKey?: string): string => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sectionData = (translations as any)[section];
      if (!sectionData) return key;
      
      const keyData = sectionData[key];
      if (!keyData) return key;
      
      // If subKey is provided, go one level deeper
      if (subKey) {
        const subKeyData = keyData[subKey];
        if (subKeyData && subKeyData[language]) {
          return subKeyData[language];
        }
        return subKey;
      }
      
      // Direct translation
      if (keyData[language]) {
        return keyData[language];
      }
      
      return key;
    } catch {
      return key;
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
