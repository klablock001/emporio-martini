import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const [products, baskets, orders] = await Promise.all([
      prisma.product.groupBy({
        by: ["isActive"],
        _count: true,
      }),
      prisma.basket.groupBy({
        by: ["isActive"],
        _count: true,
      }),
      prisma.order.groupBy({
        by: ["status"],
        _count: true,
        _sum: { total: true },
      }),
    ]);

    const productStats = products.reduce(
      (acc, p) => {
        if (p.isActive) acc.active += p._count;
        else acc.inactive += p._count;
        return acc;
      },
      { total: 0, active: 0, inactive: 0 }
    );

    productStats.total = productStats.active + productStats.inactive;

    const featuredProducts = await prisma.product.count({
      where: { isFeatured: true, isActive: true },
    });

    const basketStats = baskets.reduce(
      (acc, b) => {
        if (b.isActive) acc.active += b._count;
        return acc;
      },
      { total: 0, active: 0 }
    );
    basketStats.total = await prisma.basket.count();

    const featuredBaskets = await prisma.basket.count({
      where: { isFeatured: true, isActive: true },
    });

    const orderStats = orders.reduce(
      (acc, o) => {
        acc.total += o._count;
        if (o.status === "PENDING") acc.pending += o._count;
        else if (o.status === "RECEIVED") acc.received += o._count;
        else if (o.status === "PREPARING") acc.preparing += o._count;
        else if (o.status === "READY_FOR_DELIVERY") acc.readyForDelivery += o._count;
        else if (o.status === "DELIVERED") acc.delivered += o._count;
        else if (o.status === "CANCELLED") acc.cancelled += o._count;

        if (o._sum.total && (o.status === "DELIVERED" || o.status === "RECEIVED")) {
          acc.revenue += o._sum.total;
        }
        return acc;
      },
      {
        total: 0,
        pending: 0,
        received: 0,
        preparing: 0,
        readyForDelivery: 0,
        delivered: 0,
        cancelled: 0,
        revenue: 0,
      }
    );

    return NextResponse.json({
      products: { ...productStats, featured: featuredProducts },
      baskets: { ...basketStats, featured: featuredBaskets },
      orders: orderStats,
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return NextResponse.json({ error: "Erro ao buscar estatísticas" }, { status: 500 });
  }
}