"use client";

import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { api, buildAbsoluteUrl } from "@/lib/api";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ContactAdminModal } from "@/components/products/ContactAdminModal";
import { RelatedProducts } from "@/components/products/RelatedProducts";

export default function ProductDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", id],
    queryFn: () => api.get<Product>(`/products/${id}`),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="aspect-square bg-muted animate-pulse rounded-sm" />
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-muted animate-pulse rounded-sm" />
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="h-8 bg-muted animate-pulse rounded w-3/4" />
              <div className="h-4 bg-muted animate-pulse rounded" />
              <div className="h-4 bg-muted animate-pulse rounded w-5/6" />
              <div className="h-12 bg-muted animate-pulse rounded w-1/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif font-bold text-primary mb-4">{t("products.notFound")}</h1>
          <Link to="/products" className="text-secondary hover:underline">
            {t("products.backToProducts")}
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-foreground/70">
          <Link to="/" className="hover:text-primary transition-colors">
            {t("nav.home")}
          </Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-primary transition-colors">
            {t("nav.products")}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-sm bg-muted">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImageIndex}
                  src={
                    product.images[selectedImageIndex]
                      ? buildAbsoluteUrl(product.images[selectedImageIndex].imageUrl)
                      : "/placeholder.svg"
                  }
                  alt={product.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 hover:bg-white hover:scale-110 rounded-full transition-all shadow-lg"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6 text-primary" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 hover:bg-white hover:scale-110 rounded-full transition-all shadow-lg"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6 text-primary" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square overflow-hidden rounded-sm border-2 transition-all ${
                      index === selectedImageIndex ? "border-primary" : "border-transparent hover:border-muted"
                    }`}
                  >
                    <img
                      src={image ? buildAbsoluteUrl(image.imageUrl) : "/placeholder.svg"}
                      alt={`${product.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl font-serif font-bold text-primary mb-4 text-balance">{product.title}</h1>
              <p className="text-3xl font-semibold text-secondary mb-6">{formatPrice(product.price)}</p>
              <p className="text-foreground/70 leading-relaxed mb-8">{product.description}</p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                {/* Phone call */}
                <a
                  href="tel:+998958404443"
                  className="w-full sm:w-auto flex-1 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-primary/90 hover:shadow-lg transition-all text-center"
                >
                  {t("products.contact.callAdmin")}
                </a>

                {/* Telegram link */}
                <a
                  href="https://t.me/+998958404443"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex-1 px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-md hover:bg-secondary/90 hover:shadow-lg transition-all text-center"
                >
                  {t("products.contact.messageTelegram")}
                </a>
              </div>
            </motion.div>

            {/* Additional Info */}
            <div className="border-t border-border pt-6 space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{t("products.feature_details.quality.title")}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {t("products.feature_details.quality.description")}
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{t("products.feature_details.delivery.title")}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {t("products.feature_details.delivery.description")}
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{t("products.feature_details.warranty.title")}</h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {t("products.feature_details.warranty.description")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <RelatedProducts categoryId={product.categoryId} currentProductId={product.id} />
      </div>

      {/* Contact Modal */}
      <ContactAdminModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        productId={product.id}
        productName={product.title}
      />
    </div>
  );
}
