"use client";

import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-[${brand.colors.text}] mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full px-4 py-2.5 bg-white border rounded-[${brand.borderRadius.md}]",
            "text-[${brand.colors.text}] placeholder-[${brand.colors.textMuted}]",
            "focus:outline-none focus:ring-2 focus:ring-[${brand.colors.primary}] focus:border-transparent",
            "disabled:bg-[${brand.colors.cream}] disabled:cursor-not-allowed",
            "transition-all duration-200",
            error && "border-red-500 focus:ring-red-500",
            !error && "border-[${brand.colors.border}]",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-1.5 text-sm text-[${brand.colors.textMuted}]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";