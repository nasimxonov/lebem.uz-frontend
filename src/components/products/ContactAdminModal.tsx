"use client";

import type React from "react";

import { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { api } from "@/lib/api";
import { toast } from "sonner";

interface ContactAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
  productName: string;
}

export function ContactAdminModal({ isOpen, onClose, productId, productName }: ContactAdminModalProps) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ title: "", phone: "", message: "" });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await api.post("/contact-admin", {
        productId,
        ...formData,
      });
      toast.success(t("contact.messages.success"));
      onClose();
      setFormData({ title: "", phone: "", message: "" });
    } catch (error) {
      toast.error(t("contact.messages.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-background rounded-sm shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-primary">{t("contact.title")}</h2>
                  <p className="text-sm text-foreground/70 mt-1">
                    {t("contact.inquiringAbout")}: {productName}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                  aria-label={t("contact.closeModal")}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-medium text-sm">
                    {t("contact.form.name.label")}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder={t("contact.form.name.placeholder")}
                    className="w-full p-2 border border-border rounded-sm"
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    value={formData.title}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="font-medium text-sm">
                    {t("contact.form.phone.label")}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder={t("contact.form.phone.placeholder")}
                    className="w-full p-2 border border-border rounded-sm"
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    value={formData.phone}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="font-medium text-sm">
                    {t("contact.form.message.label")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder={t("contact.form.message.placeholder")}
                    className="w-full p-2 border border-border rounded-sm resize-none"
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    value={formData.message}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full p-2 bg-primary text-white rounded-sm hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : t("contact.form.submit")}
                </button>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
