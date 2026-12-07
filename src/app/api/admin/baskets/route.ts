import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const search = searchParams.get("search");
    const type = searchParams.get("type");
    const status = searchParams.get("status");
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { slug: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    if (type) where.type = type;
    if (status === "active") where.isActive = true;
    else if (status === "inactive") where.isActive = false;

    const validSortFields = ["name", "price", "createdAt", "updatedAt", "isActive", "isFeatured", "type"] as const;
    const orderBy = validSortFields.includes(sortBy as any) ? { [sortBy]: sortOrder } : { createdAt: "desc" as const };

    const [baskets, total] = await Promise.all([
      prisma.basket.findMany({
        where,
        include: {
          items: {
            include: {
              product: { select: { id: true, name: true } },
            },
          },
        },
        orderBy,
        take: limit,
        skip: (page - 1) * limit,
      }),
      prisma.basket.count({ where }),
    ]);

    return NextResponse.json({
      baskets,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching admin baskets:", error);
    return NextResponse.json({ error: "Erro ao buscar cestas" }, { status: 500 });
  }
}