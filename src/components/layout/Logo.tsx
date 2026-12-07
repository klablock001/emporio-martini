import Link from "next/link";
import { brand } from "@/lib/brand";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({ size = "md", className = "" }: LogoProps) {
  const sizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <Link
      href="/"
      className={`group flex flex-col items-start leading-none ${className}`}
      aria-label={`${brand.name} - Página inicial`}
    >
      <span
        className={`font-heading font-bold text-[${brand.colors.primary}] tracking-tight ${sizes[size]}`}
        style={{ fontFamily: brand.typography.heading }}
      >
        EMPÓRIO
      </span>
      <span
        className={`font-heading font-light text-[${brand.colors.accent}] tracking-[0.3em] uppercase ${
          size === "lg" ? "text-lg" : size === "md" ? "text-sm" : "text-xs"
        }`}
        style={{ fontFamily: brand.typography.accent }}
      >
        MARTINI
      </span>
      <span className="mt-1 h-0.5 w-full bg-[${brand.colors.accent}] opacity-60 transition-all duration-300 group-hover:opacity-100" />
    </Link>
  );
}