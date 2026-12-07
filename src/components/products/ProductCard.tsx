"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { brand } from "@/lib/brand";
import { ShoppingBag, Heart, Tag, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "featured";
  showAddToCart?: boolean;
}

export function ProductCard({ product, variant = "default", showAddToCart = true }: ProductCardProps) {
  const { addItem } = useCart();
  const primaryImage = product.images?.[0]?.url;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      type: "product",
      product,
      quantity: 1,
      price: product.price || 0,
      name: product.name,
      image: primaryImage || null,
    });
  };

  if (variant === "compact") {
    return (
      <Link
        href={`/produto/${product.slug}`}
        className="flex gap-3 p-3 bg-cream/50 rounded-xl hover:bg-cream/80 transition-colors group"
      >
        <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-white">
          {primaryImage ? (
            <Image src={primaryImage} alt="" fill className="object-cover" sizes="64px" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-text-muted">
              <Tag className="w-6 h-6" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-sm truncate group-hover:text-primary transition-colors">{product.name}</h4>
          {product.brand && (
            <p className="text-xs text-text-muted">{product.brand.name}</p>
          )}
          <p className="font-medium text-primary mt-1">{formatPrice(product.price)}</p>
        </div>
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Card variant="elevated" padding="none" className="overflow-hidden h-full flex flex-col group">
        <Link href={`/produto/${product.slug}`} className="block relative aspect-square overflow-hidden" aria-label={product.name}>
          {primaryImage ? (
            <Image
              src={primaryImage}
              alt=""
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-cream text-text-muted">
              <Tag className="w-12 h-12" />
            </div>
          )}
          {product.isFeatured && (
            <span className="absolute top-3 left-3 px-2 py-1 bg-primary/90 text-white text-xs font-medium rounded-full">
              Destaque
            </span>
          )}
          {product.showWithoutPrice || !product.price ? (
            <span className="absolute top-3 right-3 px-2 py-1 bg-coffee/90 text-white text-xs font-medium rounded-full">
              Consultar
            </span>
          ) : null}
        </Link>
        <CardContent className="p-5 space-y-3 flex-1 flex flex-col">
          {product.category && (
            <Link href={`/categoria/${product.category.slug}`} className="text-xs text-text-muted hover:text-primary transition-colors">
              {product.category.name}
            </Link>
          )}
          <Link href={`/produto/${product.slug}`} className="block">
            <h3 className="font-serif text-lg font-medium group-hover:text-primary transition-colors line-clamp-2">{product.name}</h3>
          </Link>
          {product.brand && (
            <p className="text-sm text-text-muted">{product.brand.name}</p>
          )}
          <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
            <div className="flex items-baseline gap-2">
              {product.price ? (
                <span className="font-semibold text-primary">{formatPrice(product.price)}</span>
              ) : (
                <span className="text-sm text-text-muted">Consulte disponibilidade</span>
              )}
              {product.compareAtPrice && product.price && product.compareAtPrice > product.price && (
                <span className="text-sm line-through text-text-muted">{formatPrice(product.compareAtPrice)}</span>
              )}
            </div>
            {showAddToCart && product.price && product.isActive && (
              <button
                onClick={handleAddToCart}
                className="p-2 rounded-lg bg-cream text-primary hover:bg-primary hover:text-white transition-colors"
                aria-label={`Adicionar ${product.name} à sacola`}
              >
                <ShoppingBag className="w-5 h-5" />
              </button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="outlined" padding="none" className="overflow-hidden h-full flex flex-col group">
      <Link href={`/produto/${product.slug}`} className="block relative aspect-square overflow-hidden" aria-label={product.name}>
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-cream text-text-muted">
            <Tag className="w-12 h-12" />
          </div>
        )}
        {product.isFeatured && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-primary/90 text-white text-xs font-medium rounded-full">
            Destaque
          </span>
        )}
        {!product.price && product.showWithoutPrice && (
          <span className="absolute top-3 right-3 px-2 py-1 bg-coffee/90 text-white text-xs font-medium rounded-full">
            Consultar
          </span>
        )}
      </Link>
      <CardContent className="p-4 space-y-2 flex-1 flex flex-col">
        {product.category && (
          <Link href={`/categoria/${product.category.slug}`} className="text-xs text-text-muted hover:text-primary transition-colors">
            {product.category.name}
          </Link>
        )}
        <Link href={`/produto/${product.slug}`} className="block">
          <h3 className="font-serif text-base font-medium group-hover:text-primary transition-colors line-clamp-2">{product.name}</h3>
        </Link>
        {product.shortDescription && (
          <p className="text-sm text-text-muted line-clamp-2">{product.shortDescription}</p>
        )}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
          <div className="flex items-baseline gap-2">
            {product.price ? (
              <span className="font-semibold text-primary">{formatPrice(product.price)}</span>
            ) : (
              <span className="text-sm text-text-muted">Consulte disponibilidade</span>
            )}
            {product.compareAtPrice && product.price && product.compareAtPrice > product.price && (
              <span className="text-sm line-through text-text-muted">{formatPrice(product.compareAtPrice)}</span>
            )}
          </div>
          {showAddToCart && product.price && product.isActive && (
            <button
              onClick={handleAddToCart}
              className="p-2 rounded-lg bg-cream text-primary hover:bg-primary hover:text-white transition-colors"
              aria-label={`Adicionar ${product.name} à sacola`}
            >
              <ShoppingBag className="w-5 h-5" />
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}