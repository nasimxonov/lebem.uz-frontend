"use client";

import type { Category } from "@/types";
import { useTranslation } from "react-i18next";

interface ProductFiltersProps {
  categories: Category[];
  selectedCategory: string | null;
  onCategoryChange: (categoryId: string | null) => void;
  isLoading: boolean;
}

export function ProductFilters({ categories, selectedCategory, onCategoryChange, isLoading }: ProductFiltersProps) {
  const { t } = useTranslation();
  if (isLoading) {
    return (
      <div className="space-y-2">
        <div className="h-4 bg-muted animate-pulse rounded w-1/2" />
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-8 bg-muted animate-pulse rounded" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-sm font-semibold text-foreground mb-3">{t("products.categories")}</h3>
      <div className="space-y-2">
        <button
          onClick={() => onCategoryChange(null)}
          className={`w-full text-left px-4 py-2 rounded-sm transition-colors ${
            !selectedCategory
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"
          }`}
        >
          {t("products.allProducts")}
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(String(category.id))}
            className={`w-full text-left px-4 py-2 rounded-sm transition-colors ${
              selectedCategory === String(category.id)
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>
    </div>
  );
}
