import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters.")
});

export const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name is required."),
  customerEmail: z.string().email("Enter a valid email address."),
  customerPhone: z.string().min(7, "Phone number is required."),
  shippingLine1: z.string().min(8, "Shipping address is required."),
  shippingCity: z.string().min(2, "City is required."),
  notes: z.string().max(500).optional()
});

export const categorySchema = z.object({
  name: z.string().min(2, "Category name is required."),
  description: z.string().max(250).optional()
});

export const productSchema = z.object({
  name: z.string().min(2, "Product name is required."),
  description: z.string().min(20, "Description must be at least 20 characters."),
  brand: z.string().min(2, "Brand is required."),
  sku: z.string().min(3, "SKU is required."),
  image: z.string().url("Image must be a valid URL."),
  price: z.coerce.number().positive("Price must be greater than zero."),
  stock: z.coerce.number().int().min(0, "Stock cannot be negative."),
  categoryId: z.string().min(1, "Category is required."),
  featured: z.coerce.boolean().optional()
});

export const statusSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"])
});
