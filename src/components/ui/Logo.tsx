"use client";

import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "default" | "light" | "dark" | "icon";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function Logo({ variant = "default", size = "md", className }: LogoProps) {
  const sizes = {
    sm: { fontSize: "text-xl", iconSize: "w-6 h-6" },
    md: { fontSize: "text-2xl", iconSize: "w-8 h-8" },
    lg: { fontSize: "text-3xl", iconSize: "w-10 h-10" },
    xl: { fontSize: "text-4xl", iconSize: "w-12 h-12" },
  };

  const colors = {
    default: "text-[${brand.colors.primary}]",
    light: "text-white",
    dark: "text-[${brand.colors.coffee}]",
    icon: "text-[${brand.colors.primary}]",
  };

  const { fontSize, iconSize } = sizes[size];
  const colorClass = colors[variant];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn(iconSize, colorClass)} aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" rx="4" className="fill-current opacity-10"/>
          <path d="M8 16L14 22L24 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-60"/>
          <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.5" className="opacity-40"/>
        </svg>
      </div>
      {variant !== "icon" && (
        <span className={cn("font-serif font-medium tracking-tight", fontSize, colorClass)}>
          Empório Martini
        </span>
      )}
    </div>
  );
}

export function LogoMark({ size = "md", className }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const sizes = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-14 h-14",
  };

  return (
    <div className={cn(sizes[size], "text-[${brand.colors.primary}]", className)} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="4" className="fill-current opacity-10"/>
        <path d="M8 16L14 22L24 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-60"/>
        <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.5" className="opacity-40"/>
      </svg>
    </div>
  );
}