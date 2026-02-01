/*
 * Design: Industrial Luxury
 * About section with team image, company stats, and bilingual support
 */

import { motion } from "framer-motion";
import { Award, Users, Car, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Calendar,
      value: "15+",
      labelKey: "years",
    },
    {
      icon: Users,
      value: "50+",
      labelKey: "technicians",
    },
    {
      icon: Car,
      value: "10,000+",
      labelKey: "cars",
    },
    {
      icon: Award,
      value: "100%",
      labelKey: "satisfaction",
    },
  ];

  return (
    <section id="about" className="py-20 bg-card relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-transparent via-primary/50 to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/images/about-team.jpg"
                alt="Dubai Car Garage Team"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 lg:left-auto lg:-right-6 bg-card card-industrial rounded-xl p-6 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gold-gradient">15+</div>
                  <div className="text-sm text-muted-foreground">{t("stats", "excellence")}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium mb-4 block">{t("about", "subtitle")}</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-foreground">{t("about", "title1")}</span>
              <br />
              <span className="text-gold-gradient">{t("about", "title2")}</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>{t("about", "para1")}</p>
              <p>{t("about", "para2")}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-background/50 rounded-xl p-4 border border-border/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-foreground">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{t("stats", stat.labelKey)}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
