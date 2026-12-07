"use client";

import { ProductCard } from "./ProductCard";
import type { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
  variant?: "default" | "compact" | "featured";
  columns?: { base?: number; sm?: number; md?: number; lg?: number; xl?: number };
  showAddToCart?: boolean;
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  variant = "default",
  columns = { base: 1, sm: 2, md: 3, lg: 4 },
  showAddToCart = true,
  emptyMessage = "Nenhum produto encontrado.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <h3 className="font-serif text-xl font-medium mb-2">Nenhum produto</h3>
        <p className="text-text-muted">{emptyMessage}</p>
      </div>
    );
  }

  const gridClasses = `
    grid gap-6
    grid-cols-${columns.base || 1}
    ${columns.sm ? `sm:grid-cols-${columns.sm}` : ""}
    ${columns.md ? `md:grid-cols-${columns.md}` : ""}
    ${columns.lg ? `lg:grid-cols-${columns.lg}` : ""}
    ${columns.xl ? `xl:grid-cols-${columns.xl}` : ""}
  `;

  return (
    <div className={gridClasses} role="list" aria-label="Lista de produtos">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          variant={variant}
          showAddToCart={showAddToCart}
        />
      ))}
    </div>
  );
}