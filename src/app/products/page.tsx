import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product-card";
import { ProductFilters } from "@/components/product-filters";
import { EmptyState } from "@/components/empty-state";

type ProductsPageProps = {
  searchParams: {
    q?: string;
    category?: string;
    brand?: string;
    min?: string;
    max?: string;
  };
};

export const dynamic = "force-dynamic";

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const min = searchParams.min ? Number(searchParams.min) : undefined;
  const max = searchParams.max ? Number(searchParams.max) : undefined;

  const where: Prisma.ProductWhereInput = {
    AND: [
      searchParams.q
        ? {
            OR: [
              { name: { contains: searchParams.q, mode: "insensitive" } },
              { brand: { contains: searchParams.q, mode: "insensitive" } },
              { description: { contains: searchParams.q, mode: "insensitive" } }
            ]
          }
        : {},
      searchParams.category ? { category: { slug: searchParams.category } } : {},
      searchParams.brand ? { brand: searchParams.brand } : {},
      min || max
        ? {
            price: {
              gte: min,
              lte: max
            }
          }
        : {}
    ]
  };

  const [products, categories, brands] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: "desc" }
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.product.findMany({
      distinct: ["brand"],
      select: { brand: true },
      orderBy: { brand: "asc" }
    })
  ]);

  return (
    <section className="section py-10">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Catalog</p>
        <h1 className="mt-1 text-3xl font-black text-navy-950">Shop accessories</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Search and filter computer and mobile accessories by category, brand, and price.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <ProductFilters
          categories={categories}
          brands={brands.map((item) => item.brand)}
          current={searchParams}
        />
        {products.length ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No products found"
            message="Adjust the search or filters to find matching accessories."
            href="/products"
            action="Clear filters"
          />
        )}
      </div>
    </section>
  );
}
