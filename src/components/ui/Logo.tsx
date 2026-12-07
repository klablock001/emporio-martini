"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "default" | "light" | "dark" | "icon";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function Logo({ variant = "default", size = "md", className }: LogoProps) {
  const sizes = {
    sm: { width: 32, height: 32 },
    md: { width: 48, height: 48 },
    lg: { width: 64, height: 64 },
    xl: { width: 80, height: 80 },
  };

  const { width, height } = sizes[size];

  return (
    <div className={cn("flex items-center", className)}>
      <Image
        src="/images/logo/logo-transparente.png"
        alt="Empório Martini"
        width={width}
        height={height}
        className="object-contain"
        priority
      />
    </div>
  );
}

export function LogoMark({ size = "md", className }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const sizes = {
    sm: { width: 24, height: 24 },
    md: { width: 40, height: 40 },
    lg: { width: 56, height: 56 },
  };

  const { width, height } = sizes[size];

  return (
    <Image
      src="/images/logo/logo-transparente.png"
      alt=""
      width={width}
      height={height}
      className={cn("object-contain", className)}
      aria-hidden="true"
    />
  );
}
