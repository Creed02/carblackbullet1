/*
 * Design: Industrial Luxury
 * Why choose us section with compelling reasons and bilingual support
 */

import { motion } from "framer-motion";
import { 
  Shield, 
  Clock, 
  BadgeCheck, 
  Wallet, 
  HeadphonesIcon, 
  MapPin 
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function WhyUsSection() {
  const { t } = useLanguage();

  const reasons = [
    { icon: BadgeCheck, key: "certified" },
    { icon: Shield, key: "warranty" },
    { icon: Clock, key: "speed" },
    { icon: Wallet, key: "prices" },
    { icon: HeadphonesIcon, key: "support" },
    { icon: MapPin, key: "location" },
  ];

  return (
    <section id="why-us" className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>
      
      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">{t("whyUs", "subtitle")}</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">{t("whyUs", "title1")}</span>
            <span className="text-gold-gradient">{t("whyUs", "title2")}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("whyUs", "description")}
          </p>
          <div className="section-divider w-32 mx-auto mt-8" />
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="card-industrial rounded-2xl p-6 h-full transition-all duration-300 hover:translate-y-[-4px]">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-5 group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-300">
                  <reason.icon className="w-7 h-7 text-primary" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {t("reasons", reason.key, "title")}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t("reasons", reason.key, "desc")}
                </p>

                {/* Decorative corner */}
                <div className="absolute top-0 left-0 w-20 h-20 overflow-hidden rounded-tl-2xl">
                  <div className="absolute -top-10 -left-10 w-20 h-20 bg-primary/5 rotate-45 group-hover:bg-primary/10 transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 card-industrial rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              <span className="text-foreground">{t("whyUs", "ctaTitle1")}</span>
              <span className="text-gold-gradient">{t("whyUs", "ctaTitle2")}</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              {t("whyUs", "ctaDesc")}
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-block btn-metallic text-primary-foreground font-semibold px-8 py-4 rounded-lg text-lg"
            >
              {t("nav", "bookNow")}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
