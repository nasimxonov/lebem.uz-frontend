"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Lightbulb, CalendarCheck, HandCoins } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function AboutPage() {
  const { t } = useTranslation();

  const values = [
    {
      icon: HeartHandshake,
      title: t("aboutPage.value1Title"),
    },
    {
      icon: HandCoins,
      title: t("aboutPage.value2Title"),
    },
    {
      icon: Lightbulb,
      title: t("aboutPage.value3Title"),
    },
    {
      icon: CalendarCheck,
      title: t("aboutPage.value4Title"),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-muted py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary text-balance">
              {t("aboutPage.title")}
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed text-balance">{t("aboutPage.subtitle")}</p>
          </motion.div>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img src="/about-image.jpg" alt="Our workshop" className="w-full h-[500px] object-cover rounded-sm" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary text-balance">
                {t("aboutPage.storyTitle")}
              </h2>
              <div className="space-y-4 text-foreground/70 leading-relaxed">
                <p>{t("aboutPage.storyP1")}</p>
                <p>{t("aboutPage.storyP2")}</p>
                <p>{t("aboutPage.storyP3")}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary text-balance">
              {t("aboutPage.valuesTitle")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-background p-8 rounded-sm text-center space-y-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-primary">{value.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-5xl font-serif font-bold text-primary mb-2">19 yilllik</div>
              <div className="text-foreground/70">{t("aboutPage.stat1")}</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="text-5xl font-serif font-bold text-primary mb-2">10,000+</div>
              <div className="text-foreground/70">{t("aboutPage.stat2")}</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-5xl font-serif font-bold text-primary mb-2">250+</div>
              <div className="text-foreground/70">{t("aboutPage.stat3")}</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-balance">{t("aboutPage.ctaTitle")}</h2>
            <div className="flex gap-4 justify-center">
              <Link
                to="/products"
                className="inline-block px-8 py-4 bg-white text-primary font-semibold rounded-sm hover:bg-white/90 transition-colors"
              >
                {t("aboutPage.ctaButton1")}
              </Link>
              <Link
                to="tel:+998958404443"
                className="inline-block px-8 py-4 bg-white text-primary font-semibold rounded-sm hover:bg-white/90 transition-colors"
              >
                {t("aboutPage.ctaButton2")}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
