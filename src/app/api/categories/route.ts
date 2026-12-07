import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get("featured");
    const parentOnly = searchParams.get("parentOnly");

    const where: any = {};

    if (featured === "true") {
      where.featured = true;
    }

    if (parentOnly === "true") {
      where.parentId = null;
    }

    const categories = await prisma.category.findMany({
      where,
      include: {
        children: {
          orderBy: { order: "asc" },
        },
        _count: {
          select: { products: { where: { isActive: true } } },
        },
        parent: true,
      },
      orderBy: { order: "asc" },
    });

    return NextResponse.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json({ error: "Erro ao buscar categorias" }, { status: 500 });
  }
}