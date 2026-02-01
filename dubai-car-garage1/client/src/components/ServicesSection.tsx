/*
 * Design: Industrial Luxury
 * Services section with elegant cards, gold accents, and bilingual support
 */

import { motion } from "framer-motion";
import { 
  Wrench, 
  Car, 
  Gauge, 
  Paintbrush, 
  Cog, 
  Battery,
  Wind,
  CircleDot
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ServicesSection() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Wrench,
      titleKey: "engine",
      image: "/images/service-engine.jpg",
    },
    {
      icon: Paintbrush,
      titleKey: "body",
      image: "/images/service-body.jpg",
    },
    {
      icon: Gauge,
      titleKey: "diagnostic",
      image: "/images/service-diagnostic.jpg",
    },
    {
      icon: Car,
      titleKey: "oil",
      image: null,
    },
    {
      icon: Cog,
      titleKey: "transmission",
      image: null,
    },
    {
      icon: Battery,
      titleKey: "electrical",
      image: null,
    },
    {
      icon: Wind,
      titleKey: "ac",
      image: null,
    },
    {
      icon: CircleDot,
      titleKey: "tires",
      image: null,
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-card">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-4 block">{t("services", "subtitle")}</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">{t("services", "title1")}</span>
            <span className="text-gold-gradient">{t("services", "title2")}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("services", "description")}
          </p>
          <div className="section-divider w-32 mx-auto mt-8" />
        </motion.div>

        {/* Featured Services with Images */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {services.slice(0, 3).map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group card-industrial rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image || ""}
                  alt={t("serviceItems", service.titleKey, "title")}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-primary/90 flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {t("serviceItems", service.titleKey, "title")}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t("serviceItems", service.titleKey, "desc")}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.slice(3).map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group card-industrial rounded-xl p-5 text-center hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {t("serviceItems", service.titleKey, "title")}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {t("serviceItems", service.titleKey, "desc")}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
