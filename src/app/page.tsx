import Link from "next/link";
import { ArrowRight, BadgeCheck, PackageCheck, Truck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product-card";

export default async function HomePage() {
  const [categories, featuredProducts] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.product.findMany({
      where: { featured: true },
      include: { category: true },
      orderBy: { createdAt: "desc" },
      take: 8
    })
  ]);

  return (
    <>
      <section className="bg-navy-950 text-white">
        <div className="section grid min-h-[520px] items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-orange-200 ring-1 ring-white/15">
              Cash on Delivery available
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Computer and mobile accessories that keep work moving.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              Shop keyboards, mice, chargers, cables, audio gear, hubs, and stands from reliable everyday tech brands.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">
                Shop products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/categories/keyboards" className="inline-flex items-center justify-center rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">
                Browse keyboards
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-lg border border-white/10 bg-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
                alt="Desk with laptop and tech accessories"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: PackageCheck, title: "Stock-aware catalog", text: "Live inventory controls prevent overselling." },
            { icon: Truck, title: "COD checkout", text: "Customers pay when the order arrives." },
            { icon: BadgeCheck, title: "Curated accessories", text: "Focused range for computers and phones." }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <Icon className="h-6 w-6 text-accent-500" aria-hidden="true" />
                <h2 className="mt-3 font-bold text-navy-950">{item.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section py-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Categories</p>
            <h2 className="mt-1 text-2xl font-black text-navy-950">Shop by accessory type</h2>
          </div>
          <Link href="/products" className="hidden text-sm font-bold text-accent-600 hover:text-accent-700 sm:inline">
            View all
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-accent-200 hover:shadow-soft"
            >
              <h3 className="font-bold text-navy-950">{category.name}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Featured</p>
            <h2 className="mt-1 text-2xl font-black text-navy-950">Popular tech picks</h2>
          </div>
          <Link href="/products" className="text-sm font-bold text-accent-600 hover:text-accent-700">
            Browse catalog
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
