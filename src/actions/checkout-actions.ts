"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/access";
import { orderNumber } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/lib/validations";

export async function placeOrder(formData: FormData) {
  const session = await requireUser();
  const parsed = checkoutSchema.safeParse({
    customerName: formData.get("customerName"),
    customerEmail: formData.get("customerEmail"),
    customerPhone: formData.get("customerPhone"),
    shippingLine1: formData.get("shippingLine1"),
    shippingCity: formData.get("shippingCity"),
    notes: formData.get("notes") || undefined
  });

  if (!parsed.success) {
    redirect(`/checkout?error=${encodeURIComponent(parsed.error.errors[0]?.message ?? "Invalid checkout details.")}`);
  }

  const cartItems = await prisma.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: true }
  });

  if (cartItems.length === 0) {
    redirect("/cart?error=empty");
  }

  const outOfStock = cartItems.find((item) => item.quantity > item.product.stock);
  if (outOfStock) {
    redirect(`/cart?error=${encodeURIComponent(`${outOfStock.product.name} has limited stock.`)}`);
  }

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        orderNumber: orderNumber(),
        userId: session.user.id,
        total: new Prisma.Decimal(total),
        ...parsed.data,
        items: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
            name: item.product.name,
            image: item.product.image
          }))
        }
      }
    });

    for (const item of cartItems) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } }
      });
    }

    await tx.cartItem.deleteMany({ where: { userId: session.user.id } });
    return created;
  });

  revalidatePath("/cart");
  revalidatePath("/orders");
  redirect(`/orders/${order.id}`);
}
