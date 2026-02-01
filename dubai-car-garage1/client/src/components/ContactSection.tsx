/*
 * Design: Industrial Luxury
 * Contact section with form, contact information, and bilingual support
 */

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  MessageCircle,
  Instagram,
  Facebook
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";

const socialLinks = [
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/971561999594" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
];

export default function ContactSection() {
  const { t, isRTL } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    carType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      titleKey: "callUs",
      details: ["+971 561999594", "+971 4 123 4567"],
      action: "tel:+971561999594",
      isLTR: true,
    },
    {
      icon: Mail,
      titleKey: "emailUs",
      details: ["info@dubaigarage.ae"],
      action: "mailto:info@dubaigarage.ae",
      isLTR: true,
    },
    {
      icon: MapPin,
      titleKey: "address",
      detailKeys: ["addressLine1", "addressLine2"],
      action: "https://maps.google.com",
      isLTR: false,
    },
    {
      icon: Clock,
      titleKey: "workingHours",
      detailKeys: ["workingHoursLine1", "workingHoursLine2"],
      action: null,
      isLTR: false,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success(t("contact", "successMessage"));
    setFormData({ name: "", phone: "", email: "", carType: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 bg-card relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-transparent via-primary/50 to-transparent" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">{t("contact", "subtitle")}</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">{t("contact", "title1")}</span>
            <span className="text-gold-gradient">{t("contact", "title2")}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("contact", "description")}
          </p>
          <div className="section-divider w-32 mx-auto mt-8" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="card-industrial rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">{t("contact", "formTitle")}</h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact", "name")} *
                    </label>
                    <Input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t("contact", "namePlaceholder")}
                      className="bg-background/50 border-border focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact", "phone")} *
                    </label>
                    <Input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+971 50 XXX XXXX"
                      className="bg-background/50 border-border focus:border-primary"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact", "email")}
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="example@email.com"
                      className="bg-background/50 border-border focus:border-primary"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact", "carType")}
                    </label>
                    <Input
                      type="text"
                      value={formData.carType}
                      onChange={(e) => setFormData({ ...formData, carType: e.target.value })}
                      placeholder={t("contact", "carTypePlaceholder")}
                      className="bg-background/50 border-border focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t("contact", "message")} *
                  </label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t("contact", "messagePlaceholder")}
                    rows={4}
                    className="bg-background/50 border-border focus:border-primary resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-metallic text-primary-foreground font-semibold py-6 text-lg"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      {t("contact", "submitting")}
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      {t("contact", "submit")}
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                {info.action ? (
                  <a
                    href={info.action}
                    target={info.action.startsWith("http") ? "_blank" : undefined}
                    rel={info.action.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block card-industrial rounded-xl p-5 hover:border-primary/50 transition-all duration-300 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                          {t("contactInfo", info.titleKey)}
                        </h4>
                        {info.details ? (
                          info.details.map((detail, i) => (
                            <p key={i} className="text-muted-foreground" dir={info.isLTR ? "ltr" : undefined}>
                              {detail}
                            </p>
                          ))
                        ) : (
                          info.detailKeys?.map((key, i) => (
                            <p key={i} className="text-muted-foreground">
                              {t("contactInfo", key)}
                            </p>
                          ))
                        )}
                      </div>
                    </div>
                  </a>
                ) : (
                  <div className="card-industrial rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {t("contactInfo", info.titleKey)}
                        </h4>
                        {info.detailKeys?.map((key, i) => (
                          <p key={i} className="text-muted-foreground">
                            {t("contactInfo", key)}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Social Links */}
            <div className="card-industrial rounded-xl p-5">
              <h4 className="font-semibold text-foreground mb-4">{t("contactInfo", "followUs")}</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/971561999594"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#25D366] hover:bg-[#20BD5A] rounded-xl p-5 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{t("contactInfo", "whatsapp")}</h4>
                    <p className="text-white/80 text-sm">{t("contactInfo", "whatsappDesc")}</p>
                  </div>
                </div>
                <Send className={`w-5 h-5 text-white transition-transform ${isRTL ? 'group-hover:translate-x-[-4px] rotate-180' : 'group-hover:translate-x-[4px]'}`} />
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
