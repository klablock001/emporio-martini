"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary: "bg-[${brand.colors.primary}] text-white hover:bg-[${brand.colors.coffee}] focus:ring-[${brand.colors.primary}]",
      secondary: "bg-[${brand.colors.secondary}] text-white hover:bg-[${brand.colors.bordeaux}] focus:ring-[${brand.colors.secondary}]",
      outline: "border-2 border-[${brand.colors.primary}] text-[${brand.colors.primary}] hover:bg-[${brand.colors.primary}] hover:text-white focus:ring-[${brand.colors.primary}]",
      ghost: "text-[${brand.colors.text}] hover:bg-[${brand.colors.border}] focus:ring-[${brand.colors.border}]",
      accent: "bg-[${brand.colors.accent}] text-white hover:bg-[${brand.colors.caramel}] focus:ring-[${brand.colors.accent}]",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm rounded-[${brand.borderRadius.md}]",
      md: "px-6 py-3 text-base rounded-[${brand.borderRadius.lg}]",
      lg: "px-8 py-4 text-lg rounded-[${brand.borderRadius.xl}]",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";