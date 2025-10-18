import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Armchair,
  ShieldCheck,
  Handshake,
  Trophy,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Category } from "@/types";
import { api, buildAbsoluteUrl } from "@/lib/api";
import { Link } from "react-router-dom";

const partners = [
  { name: "Partner 1", logo: "/partners/Frame 2.png" },
  { name: "Partner 1", logo: "/partners/Frame 3.png" },
  { name: "Partner 1", logo: "/partners/Frame 4.png" },
  { name: "Partner 2", logo: "/partners/Frame 5.png" },
  { name: "Partner 3", logo: "/partners/Frame 6.png" },
  { name: "Partner 4", logo: "/partners/Frame 7.png" },
  { name: "Partner 5", logo: "/partners/Frame 8.png" },
  { name: "Partner 6", logo: "/partners/Frame 9.png" },
  { name: "Partner 7", logo: "/partners/Frame 12.png" },
  { name: "Partner 8", logo: "/partners/Frame 13.png" },
  { name: "Partner 9", logo: "/partners/Frame 14.png" },
  { name: "Partner 9", logo: "/partners/Frame 15.png" },
];

export default function HomePage() {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Armchair className="w-8 h-8 text-primary" />,
      title: t("whyChooseUs.warranty.title"),
      description: t("whyChooseUs.warranty.description"),
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: t("whyChooseUs.quality.title"),
      description: t("whyChooseUs.quality.description"),
    },
    {
      icon: <Handshake className="w-8 h-8 text-primary" />,
      title: t("whyChooseUs.design.title"),
      description: t("whyChooseUs.design.description"),
    },
    {
      icon: <Trophy className="w-8 h-8 text-primary" />,
      title: t("whyChooseUs.delivery.title"),
      description: t("whyChooseUs.delivery.description"),
    },
  ];
  const [currentFeature, setCurrentFeature] = useState(0);

  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: () => api.get<any>("/categories"),
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const prevFeature = () => setCurrentFeature((prev) => (prev - 1 + features.length) % features.length);
  const nextFeature = () => setCurrentFeature((prev) => (prev + 1) % features.length);

  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let requestId: number;
    let x = 0;

    const speed = 1.5;
    const totalWidth = partners.length * 200;

    const animate = () => {
      x -= speed;
      if (Math.abs(x) >= totalWidth) {
        x = 0;
      }
      setOffset(x);

      requestId = requestAnimationFrame(animate);
    };

    requestId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestId);
  }, []);

  return (
    <div className="overflow-hidden bg-background">
      {/* Why Choose Us Section */}
      <section className="py-12 md:py-16 bg-muted border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{t("whyChooseUs.title")}</h2>
            {/* <p className="text-muted-foreground text-base md:text-lg">{t("whyChooseUs.subtitle")}</p> */}
          </div>

          {/* Desktop View */}
          <div className="hidden md:grid grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl text-center border-2 border-border shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm max-w-md mx-auto">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="relative w-full max-w-3xl mx-auto md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentFeature}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-card p-8 rounded-xl text-center border-2 border-border shadow-md"
              >
                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full">
                    {features[currentFeature].icon}
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground">{features[currentFeature].title}</h3>
                  <p className="text-muted-foreground text-sm max-w-md mx-auto">
                    {features[currentFeature].description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <button
              onClick={prevFeature}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-primary/10 hover:bg-primary/20 rounded-full p-2"
            >
              <ChevronLeft className="w-5 h-5 text-primary" />
            </button>
            <button
              onClick={nextFeature}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-primary/10 hover:bg-primary/20 rounded-full p-2"
            >
              <ChevronRight className="w-5 h-5 text-primary" />
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3">{t("categories.title")}</h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">{t("categories.subtitle")}</p>
          </motion.div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-80 bg-muted animate-pulse rounded-xl border-2 border-border" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories &&
                categories.map((category: Category, index: number) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Link
                      to={`/products?category=${category.id}`}
                      className="group block relative h-80 overflow-hidden rounded-xl border-2 border-border hover:border-primary/50 transition-all duration-300"
                    >
                      <img
                        // src={categoryImages[index % categoryImages.length]}
                        src={buildAbsoluteUrl(category.image)}
                        alt={category.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-2xl font-bold mb-2 text-primary transition-colors duration-300">
                          {category.title}
                        </h3>
                        <div className="flex items-center space-x-2 text-primary transition-all duration-300">
                          <span className="font-semibold">{t("categories.viewCollection")}</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-12 md:py-16 bg-muted/50 overflow-hidden border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary">{t("partners.title")}</h2>
          </motion.div>

          <div className="relative overflow-hidden">
            <div className="flex space-x-12" style={{ transform: `translateX(${offset}px)`, willChange: "transform" }}>
              {[...partners, ...partners].map((partner, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-48 h-24 flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer py-2"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain bg-white rounded-md drop-shadow-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
