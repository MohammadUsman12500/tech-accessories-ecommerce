"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function getUserId() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session.user.id;
}

export async function addToCart(productId: string, formData?: FormData) {
  const userId = await getUserId();
  const quantity = Math.max(1, Number(formData?.get("quantity") ?? 1));

  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { stock: true }
  });

  if (!product || product.stock < 1) {
    redirect("/cart?error=unavailable");
  }

  await prisma.cartItem.upsert({
    where: { userId_productId: { userId, productId } },
    create: { userId, productId, quantity: Math.min(quantity, product.stock) },
    update: {
      quantity: {
        increment: Math.min(quantity, product.stock)
      }
    }
  });

  revalidatePath("/cart");
  redirect("/cart");
}

export async function updateCartQuantity(cartItemId: string, formData: FormData) {
  const userId = await getUserId();
  const quantity = Number(formData.get("quantity"));

  if (!Number.isInteger(quantity) || quantity < 1) {
    await prisma.cartItem.delete({ where: { id: cartItemId, userId } });
  } else {
    await prisma.cartItem.update({
      where: { id: cartItemId, userId },
      data: { quantity }
    });
  }

  revalidatePath("/cart");
}

export async function removeCartItem(cartItemId: string) {
  const userId = await getUserId();
  await prisma.cartItem.delete({ where: { id: cartItemId, userId } });
  revalidatePath("/cart");
}
