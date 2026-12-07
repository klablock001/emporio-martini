import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const allowedFields = ["status", "paymentStatus", "paymentMethod", "shippingNotes", "whatsappSent"];

    const data: any = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        data[field] = body[field];
      }
    }

    if (data.status) {
      const validStatuses = ["PENDING", "RECEIVED", "PREPARING", "READY_FOR_DELIVERY", "DELIVERED", "CANCELLED"];
      if (!validStatuses.includes(data.status)) {
        return NextResponse.json({ error: "Status inválido" }, { status: 400 });
      }

      data.statusHistory = {
        create: { status: data.status, notes: body.notes || `Status alterado para ${data.status}` },
      };
    }

    if (data.paymentStatus) {
      const validPaymentStatuses = ["PENDING", "PAID", "FAILED", "REFUNDED"];
      if (!validPaymentStatuses.includes(data.paymentStatus)) {
        return NextResponse.json({ error: "Status de pagamento inválido" }, { status: 400 });
      }
    }

    const order = await prisma.order.update({
      where: { id },
      data,
      include: {
        items: {
          include: {
            product: { select: { id: true, name: true, images: { take: 1, orderBy: { position: "asc" } } } },
            basket: { select: { id: true, name: true, image: true } },
          },
        },
        statusHistory: { orderBy: { createdAt: "desc" } },
      },
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json({ error: "Erro ao atualizar pedido" }, { status: 500 });
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const { id } = await params;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: { select: { id: true, name: true, images: { take: 1, orderBy: { position: "asc" } } } },
            basket: { select: { id: true, name: true, image: true } },
          },
        },
        statusHistory: { orderBy: { createdAt: "desc" } },
        user: { select: { id: true, name: true, email: true } },
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Pedido não encontrado" }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    return NextResponse.json({ error: "Erro ao buscar pedido" }, { status: 500 });
  }
}