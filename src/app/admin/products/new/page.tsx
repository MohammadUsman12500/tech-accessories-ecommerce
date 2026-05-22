import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/product-form";

export default async function NewProductPage({ searchParams }: { searchParams: { error?: string } }) {
  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h2 className="mb-5 text-xl font-black text-navy-950">Add product</h2>
      <ProductForm categories={categories} error={searchParams.error} />
    </div>
  );
}
