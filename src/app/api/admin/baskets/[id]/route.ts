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

    const allowedFields = [
      "name",
      "slug",
      "description",
      "shortDescription",
      "type",
      "price",
      "compareAtPrice",
      "image",
      "isActive",
      "isFeatured",
      "compositionNote",
    ];

    const data: any = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        data[field] = body[field];
      }
    }

    if (data.price !== undefined) data.price = parseFloat(data.price);
    if (data.compareAtPrice !== undefined) data.compareAtPrice = parseFloat(data.compareAtPrice);

    const basket = await prisma.basket.update({
      where: { id },
      data,
      include: {
        items: {
          include: {
            product: { select: { id: true, name: true, images: { take: 1, orderBy: { position: "asc" } } } },
          },
        },
      },
    });

    return NextResponse.json(basket);
  } catch (error) {
    console.error("Error updating basket:", error);
    return NextResponse.json({ error: "Erro ao atualizar cesta" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const { id } = await params;

    await prisma.basket.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting basket:", error);
    return NextResponse.json({ error: "Erro ao excluir cesta" }, { status: 500 });
  }
}