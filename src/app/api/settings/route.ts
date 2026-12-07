import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

const DEFAULT_SETTINGS = {
  storeName: "Empório Martini",
  storeDescription: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.",
  logo: "",
  whatsapp: "5511999999999",
  instagram: "https://instagram.com/empório-martini",
  email: "contato@emporiomartini.com.br",
  address: "Rua das Flores, 123 - Vila Madalena, São Paulo - SP",
  businessHours: "Seg a Sex: 9h às 18h | Sáb: 9h às 14h",
  deliveryInfo: "Entrega em até 2 dias úteis para São Paulo capital. Consulte prazos para outras regiões.",
  deliveryRegions: "São Paulo, Grande São Paulo",
  aboutText: "O Empório Martini nasceu da paixão por gastronomia e da vontade de compartilhar experiências únicas através de produtos selecionados com carinho.",
  heroTitle: "Pequenos detalhes, grandes experiências",
  heroSubtitle: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.",
  heroImage: "/images/hero/basket-hero.jpg",
  seoTitle: "Empório Martini — Empório Gourmet & Cestas Especiais",
  seoDescription: "Uma seleção especial de sabores para presentear, compartilhar e aproveitar os bons momentos.",
  googleAnalyticsId: "",
  metaPixelId: "",
};

export async function GET() {
  try {
    const settings = await prisma.setting.findMany();
    const settingsMap = Object.fromEntries(settings.map((s) => [s.key, s.value]));

    const merged = { ...DEFAULT_SETTINGS };
    Object.keys(merged).forEach((key) => {
      if (settingsMap[key] !== undefined) {
        (merged as any)[key] = settingsMap[key];
      }
    });

    return NextResponse.json(merged);
  } catch (error) {
    console.error("Error fetching settings:", error);
    return NextResponse.json(DEFAULT_SETTINGS);
  }
}