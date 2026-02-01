/*
 * Design: Industrial Luxury
 * Footer with company info, links, SEO-friendly content, and bilingual support
 */

import { Phone, Mail, MapPin, MessageCircle, Instagram, Facebook } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const socialLinks = [
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/971561999594" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
];

export default function Footer() {
  const { t, isRTL } = useLanguage();

  const quickLinks = [
    { href: "#home", labelKey: "home" },
    { href: "#services", labelKey: "services" },
    { href: "#about", labelKey: "about" },
    { href: "#why-us", labelKey: "whyUs" },
    { href: "#contact", labelKey: "contact" },
  ];

  const services = [
    { key: "engine" },
    { key: "body" },
    { key: "diagnostic" },
    { key: "oil" },
    { key: "transmission" },
    { key: "electrical" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[oklch(0.10_0.01_250)] border-t border-border">
      {/* Main Footer */}
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">
                  {isRTL ? "ك" : "D"}
                </span>
              </div>
              <div>
                <span className="text-lg font-bold text-foreground block">
                  {isRTL ? "بلاك بوليت" : "Black Bullet"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {isRTL ? "للسيارات" : "Auto Services"}
                </span>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {t("footer", "description")}
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-bold mb-6 gold-underline inline-block">
              {t("footer", "quickLinks")}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {t("nav", link.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-bold mb-6 gold-underline inline-block">
              {t("footer", "ourServices")}
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("#services");
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {t("serviceItems", service.key, "title")}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-foreground font-bold mb-6 gold-underline inline-block">
              {t("footer", "contactUs")}
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+971561999594" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span dir="ltr">+971 56 199 9594</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@dubaigarage.ae" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span dir="ltr">info@dubaigarage.ae</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span>
                    {t("contactInfo", "addressLine1")}, {t("contactInfo", "addressLine2")}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} {t("footer", "copyright")}
            </p>
            <p>
              {t("footer", "seoText")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
