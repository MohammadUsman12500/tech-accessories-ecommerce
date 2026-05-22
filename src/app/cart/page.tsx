import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { removeCartItem, updateCartQuantity } from "@/actions/cart-actions";
import { requireUser } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";
import { SubmitButton } from "@/components/submit-button";

export const dynamic = "force-dynamic";

export default async function CartPage({ searchParams }: { searchParams: { error?: string } }) {
  const session = await requireUser();
  const cartItems = await prisma.cartItem.findMany({
    where: { userId: session.user.id },
    include: { product: { include: { category: true } } },
    orderBy: { createdAt: "desc" }
  });

  const subtotal = cartItems.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

  return (
    <section className="section py-10">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Cart</p>
          <h1 className="mt-1 text-3xl font-black text-navy-950">Your shopping cart</h1>
        </div>
        <Link href="/products" className="btn-secondary">Continue shopping</Link>
      </div>
      {searchParams.error ? (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {searchParams.error}
        </div>
      ) : null}
      {cartItems.length ? (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cartItems.map((item) => {
              const updateAction = updateCartQuantity.bind(null, item.id);
              const removeAction = removeCartItem.bind(null, item.id);
              return (
                <article key={item.id} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[120px_1fr]">
                  <img src={item.product.image} alt={item.product.name} className="aspect-square rounded-md object-cover" />
                  <div className="grid gap-4 md:grid-cols-[1fr_auto]">
                    <div>
                      <Link href={`/products/${item.product.slug}`} className="font-bold text-navy-950 hover:text-accent-600">
                        {item.product.name}
                      </Link>
                      <p className="mt-1 text-sm text-slate-500">{item.product.category.name} / {item.product.brand}</p>
                      <p className="mt-3 font-black text-navy-950">{formatCurrency(item.product.price)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <form action={updateAction} className="flex items-center gap-2">
                        <button className="btn-secondary px-2" name="quantity" value={item.quantity - 1} aria-label="Decrease quantity">
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <input className="input w-20 text-center" name="quantity" type="number" min="1" defaultValue={item.quantity} />
                        <button className="btn-secondary px-2" name="quantity" value={item.quantity + 1} aria-label="Increase quantity">
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </form>
                      <form action={removeAction}>
                        <button className="btn-secondary px-2 text-red-600" aria-label="Remove item">
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </form>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <aside className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-black text-navy-950">Order summary</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-bold text-navy-950">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Payment</span>
                <span className="font-bold text-navy-950">Cash on Delivery</span>
              </div>
            </div>
            <Link href="/checkout" className="btn-primary mt-6 w-full">Checkout</Link>
          </aside>
        </div>
      ) : (
        <EmptyState title="Your cart is empty" message="Add accessories to your cart and checkout with Cash on Delivery." href="/products" action="Browse products" />
      )}
    </section>
  );
}
