"use client";

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  name: string;
  description: string;
  image: string;
  href: string;
  featured?: boolean;
}

export function CategoryCard({ name, description, image, href, featured = false }: CategoryCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-[${brand.borderRadius.xl}]" style={{ aspectRatio: featured ? "1" : "3/4" }}>
      <Link
        href={href}
        className="block h-full focus:outline-none focus:ring-4 focus:ring-[${brand.colors.primary}] focus:ring-offset-2 rounded-[${brand.borderRadius.xl}]"
        aria-label={`Ver categoria ${name}`}
      >
        <div className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-105">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[${brand.colors.coffee}]/80 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 p-6 h-full flex flex-col justify-end">
          <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white mb-2" style={{ fontFamily: brand.typography.heading }}>
            {name}
          </h3>
          <p className="text-white/80 text-sm sm:text-base mb-4 line-clamp-2">
            {description}
          </p>
          <div className="flex items-center gap-2 text-white font-medium group-hover:gap-3 transition-all duration-300">
            <span>Explorar</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </div>
        </div>
      </Link>
    </article>
  );
}

interface CategoryGridProps {
  categories: Array<{
    name: string;
    description: string;
    image: string;
    href: string;
  }>;
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.map((category, index) => (
        <CategoryCard
          key={category.name}
          {...category}
          featured={index === 0}
        />
      ))}
    </div>
  );
}