import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/utils";

interface OrderItemInput {
  type: "product" | "basket";
  productId?: string;
  basketId?: string;
  name: string;
  price: number;
  quantity: number;
}

interface OrderInput {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCpf?: string;
  shippingAddress: string;
  shippingCity: string;
  shippingState: string;
  shippingZip: string;
  shippingNotes?: string;
  items: OrderItemInput[];
  whatsappSent?: boolean;
}

export async function POST(request: NextRequest) {
  try {
    const body: OrderInput = await request.json();

    if (!body.customerName || !body.customerEmail || !body.customerPhone || !body.items?.length) {
      return NextResponse.json(
        { error: "Dados obrigatórios faltando" },
        { status: 400 }
      );
    }

    const subtotal = body.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingCost = subtotal >= 300 ? 0 : 25;
    const total = subtotal + shippingCost;

    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        status: "PENDING",
        subtotal,
        shippingCost,
        discount: 0,
        total,
        customerName: body.customerName,
        customerEmail: body.customerEmail,
        customerPhone: body.customerPhone,
        customerCpf: body.customerCpf,
        shippingAddress: body.shippingAddress,
        shippingCity: body.shippingCity,
        shippingState: body.shippingState,
        shippingZip: body.shippingZip,
        shippingNotes: body.shippingNotes,
        whatsappSent: body.whatsappSent || false,
        items: {
          create: body.items.map((item) => ({
            quantity: item.quantity,
            price: item.price,
            name: item.name,
            productId: item.type === "product" ? item.productId : undefined,
            basketId: item.type === "basket" ? item.basketId : undefined,
          })),
        },
        statusHistory: {
          create: { status: "PENDING", notes: "Pedido criado" },
        },
      },
      include: {
        items: true,
        statusHistory: true,
      },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ error: "Erro ao criar pedido" }, { status: 500 });
  }
}