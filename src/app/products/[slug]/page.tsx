import { notFound } from "next/navigation";
import { ShoppingCart, Truck } from "lucide-react";
import { addToCart } from "@/actions/cart-actions";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { SubmitButton } from "@/components/submit-button";

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: {
      category: true,
      reviews: {
        include: { user: true },
        orderBy: { createdAt: "desc" }
      }
    }
  });

  if (!product) {
    notFound();
  }

  const action = addToCart.bind(null, product.id);

  return (
    <section className="section py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <img src={product.image} alt={product.name} className="aspect-[4/3] w-full object-cover" />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-accent-600">{product.category.name}</p>
          <h1 className="mt-2 text-3xl font-black text-navy-950 sm:text-4xl">{product.name}</h1>
          <p className="mt-2 text-slate-500">{product.brand} / SKU {product.sku}</p>
          <p className="mt-6 text-3xl font-black text-navy-950">{formatCurrency(product.price)}</p>
          <p className="mt-4 leading-7 text-slate-700">{product.description}</p>
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <Truck className="h-4 w-4 text-accent-500" aria-hidden="true" />
              Cash on Delivery. Order confirmation by phone.
            </div>
            <p className="mt-2 text-sm text-slate-500">{product.stock > 0 ? `${product.stock} units available` : "Out of stock"}</p>
          </div>
          <form action={action} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              className="input sm:w-28"
              name="quantity"
              type="number"
              min="1"
              max={product.stock}
              defaultValue="1"
              aria-label="Quantity"
            />
            <SubmitButton className="flex-1">
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              Add to cart
            </SubmitButton>
          </form>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-black text-navy-950">Customer reviews</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {product.reviews.length ? (
            product.reviews.map((review) => (
              <article key={review.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-navy-950">{review.user.name}</p>
                  <p className="text-sm font-bold text-amber-600">{review.rating}/5</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{review.comment}</p>
              </article>
            ))
          ) : (
            <p className="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-600">
              No reviews yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
