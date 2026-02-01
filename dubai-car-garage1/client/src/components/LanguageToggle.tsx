/*
 * Language Toggle Button Component
 * Switches between Arabic and English
 */

import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="flex items-center gap-2 text-foreground/80 hover:text-primary hover:bg-primary/10 transition-all"
      aria-label={language === "ar" ? "Switch to English" : "التبديل إلى العربية"}
    >
      <Globe className="w-4 h-4" />
      <span className="font-medium">
        {language === "ar" ? "EN" : "عربي"}
      </span>
    </Button>
  );
}
