import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product-card";
import { EmptyState } from "@/components/empty-state";

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
    include: {
      products: {
        include: { category: true },
        orderBy: { createdAt: "desc" }
      }
    }
  });

  if (!category) {
    notFound();
  }

  return (
    <section className="section py-10">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Category</p>
        <h1 className="mt-1 text-3xl font-black text-navy-950">{category.name}</h1>
        <p className="mt-2 max-w-2xl text-slate-600">{category.description}</p>
      </div>
      {category.products.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {category.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState title="No products yet" message="This category is ready for new stock from the admin dashboard." />
      )}
    </section>
  );
}
