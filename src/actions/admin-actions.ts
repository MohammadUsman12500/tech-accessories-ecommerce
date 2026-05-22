"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";
import { categorySchema, productSchema, statusSchema } from "@/lib/validations";

function boolFromForm(value: FormDataEntryValue | null) {
  return value === "on" || value === "true";
}

export async function createCategory(formData: FormData) {
  await requireAdmin();
  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description") || undefined
  });

  if (!parsed.success) {
    redirect(`/admin/categories?error=${encodeURIComponent(parsed.error.errors[0]?.message ?? "Invalid category.")}`);
  }

  await prisma.category.create({
    data: {
      ...parsed.data,
      slug: slugify(parsed.data.name)
    }
  });

  revalidatePath("/admin/categories");
}

export async function deleteCategory(categoryId: string) {
  await requireAdmin();
  const products = await prisma.product.count({ where: { categoryId } });
  if (products > 0) {
    redirect("/admin/categories?error=Move or delete products before removing this category.");
  }
  await prisma.category.delete({ where: { id: categoryId } });
  revalidatePath("/admin/categories");
}

export async function createProduct(formData: FormData) {
  await requireAdmin();
  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    brand: formData.get("brand"),
    sku: formData.get("sku"),
    image: formData.get("image"),
    price: formData.get("price"),
    stock: formData.get("stock"),
    categoryId: formData.get("categoryId"),
    featured: boolFromForm(formData.get("featured"))
  });

  if (!parsed.success) {
    redirect(`/admin/products/new?error=${encodeURIComponent(parsed.error.errors[0]?.message ?? "Invalid product.")}`);
  }

  await prisma.product.create({
    data: {
      ...parsed.data,
      slug: slugify(parsed.data.name),
      price: new Prisma.Decimal(parsed.data.price),
      featured: parsed.data.featured ?? false
    }
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProduct(productId: string, formData: FormData) {
  await requireAdmin();
  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    brand: formData.get("brand"),
    sku: formData.get("sku"),
    image: formData.get("image"),
    price: formData.get("price"),
    stock: formData.get("stock"),
    categoryId: formData.get("categoryId"),
    featured: boolFromForm(formData.get("featured"))
  });

  if (!parsed.success) {
    redirect(`/admin/products/${productId}/edit?error=${encodeURIComponent(parsed.error.errors[0]?.message ?? "Invalid product.")}`);
  }

  await prisma.product.update({
    where: { id: productId },
    data: {
      ...parsed.data,
      slug: slugify(parsed.data.name),
      price: new Prisma.Decimal(parsed.data.price),
      featured: parsed.data.featured ?? false
    }
  });

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function deleteProduct(productId: string) {
  await requireAdmin();
  await prisma.product.delete({ where: { id: productId } });
  revalidatePath("/admin/products");
}

export async function updateOrderStatus(orderId: string, formData: FormData) {
  await requireAdmin();
  const parsed = statusSchema.safeParse({ status: formData.get("status") });

  if (!parsed.success) {
    redirect("/admin/orders?error=Invalid order status.");
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: parsed.data.status }
  });

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);
}
