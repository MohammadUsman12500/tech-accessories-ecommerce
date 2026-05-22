import Link from "next/link";
import type { Category, Product } from "@prisma/client";
import { ShoppingCart, Star } from "lucide-react";
import { addToCart } from "@/actions/cart-actions";
import { formatCurrency } from "@/lib/utils";
import { SubmitButton } from "@/components/submit-button";

type ProductCardProps = {
  product: Product & { category: Category };
};

export function ProductCard({ product }: ProductCardProps) {
  const action = addToCart.bind(null, product.id);

  return (
    <article className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link href={`/products/${product.slug}`} className="block bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="space-y-4 p-4">
        <div>
          <div className="flex items-center justify-between gap-3">
            <Link href={`/categories/${product.category.slug}`} className="text-xs font-semibold uppercase tracking-wide text-accent-600">
              {product.category.name}
            </Link>
            {product.featured ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                <Star className="h-3.5 w-3.5 fill-amber-400" aria-hidden="true" />
                Featured
              </span>
            ) : null}
          </div>
          <Link href={`/products/${product.slug}`} className="mt-2 block min-h-12 text-base font-bold text-navy-950 hover:text-accent-600">
            {product.name}
          </Link>
          <p className="mt-1 text-sm text-slate-500">{product.brand}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-lg font-black text-navy-950">{formatCurrency(product.price)}</p>
            <p className="text-xs text-slate-500">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>
          </div>
          <form action={action}>
            <SubmitButton className="px-3" variant={product.stock > 0 ? "primary" : "secondary"}>
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Add</span>
            </SubmitButton>
          </form>
        </div>
      </div>
    </article>
  );
}
