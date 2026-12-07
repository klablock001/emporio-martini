import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

const ALLOWED_SETTINGS = [
  "storeName",
  "storeDescription",
  "logo",
  "whatsapp",
  "instagram",
  "email",
  "address",
  "businessHours",
  "deliveryInfo",
  "deliveryRegions",
  "aboutText",
  "heroTitle",
  "heroSubtitle",
  "heroImage",
  "seoTitle",
  "seoDescription",
  "googleAnalyticsId",
  "metaPixelId",
];

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const body = await request.json();

    const updates = Object.entries(body)
      .filter(([key]) => ALLOWED_SETTINGS.includes(key))
      .map(([key, value]) => ({
        where: { key },
        data: { key, value: String(value), type: "STRING" as const },
      }));

    await Promise.all(
      updates.map((update) =>
        prisma.setting.upsert({
          where: update.where,
          create: { key: update.where.key, value: update.data.value, type: update.data.type },
          update: { value: update.data.value },
        })
      )
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving settings:", error);
    return NextResponse.json({ error: "Erro ao salvar configurações" }, { status: 500 });
  }
}