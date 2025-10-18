"use client";

import { Link } from "react-router-dom";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { buildAbsoluteUrl } from "@/lib/api";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="space-y-4">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden rounded-sm bg-muted">
          <img
            src={product.images[0] ? buildAbsoluteUrl(product.images[0].imageUrl) : "/placeholder.svg"}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Info */}
        <div className="space-y-2">
          <h3 className="font-serif font-semibold text-lg text-primary group-hover:text-secondary transition-colors">
            {product.title}
          </h3>
          <p className="text-foreground/70 text-sm line-clamp-2 leading-relaxed">{product.description}</p>
          <p className="text-xl font-semibold text-primary">{formatPrice(product.price)}</p>
        </div>
      </div>
    </Link>
  );
}
