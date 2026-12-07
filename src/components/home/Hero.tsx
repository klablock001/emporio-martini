"use client";

import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "lucide-react";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface HeroProps {
  backgroundImage?: string;
  mobileBackgroundImage?: string;
}

export function Hero({ backgroundImage = "/images/hero/hero.png", mobileBackgroundImage = "/images/hero/mobile.png" }: HeroProps) {
  return (
    <section
      className="relative min-h-[70vh] lg:min-h-[85vh] flex items-center"
      aria-labelledby="hero-title"
    >
      <div
        className="absolute inset-0 z-0 hidden lg:block"
        style={{
          backgroundImage: `linear-gradient(rgba(41,40,33,0.4), rgba(41,40,33,0.6)), url('${backgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-0 lg:hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(41,40,33,0.4), rgba(41,40,33,0.6)), url('${mobileBackgroundImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-3xl animate-fade-in">
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-white bg-[${brand.colors.primary}]/90 backdrop-blur-sm rounded-[${brand.borderRadius.md}]">
            Seleção especial para presentes
          </span>
          <h1
            id="hero-title"
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6"
            style={{ fontFamily: brand.typography.heading }}
          >
            Pequenos detalhes,<br />
            <span className="font-light">grandes experiências.</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
            {brand.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto px-8 py-4 bg-white text-[${brand.colors.primary}] hover:bg-[${brand.colors.cream}]"
            >
              Conheça nossas cestas
              <ArrowRightIcon className="ml-2 h-5 w-5" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-8 py-4 border-white text-white hover:bg-white/10"
            >
              Ver todo o empório
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}