import { placeOrder } from "@/actions/checkout-actions";
import { requireUser } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";
import { SubmitButton } from "@/components/submit-button";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({ searchParams }: { searchParams: { error?: string } }) {
  const session = await requireUser();
  const [user, cartItems] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.user.id } }),
    prisma.cartItem.findMany({
      where: { userId: session.user.id },
      include: { product: true },
      orderBy: { createdAt: "desc" }
    })
  ]);

  const total = cartItems.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

  if (!cartItems.length) {
    return (
      <section className="section py-10">
        <EmptyState title="No items to checkout" message="Add products to your cart before placing an order." href="/products" action="Browse products" />
      </section>
    );
  }

  return (
    <section className="section py-10">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Checkout</p>
        <h1 className="mt-1 text-3xl font-black text-navy-950">Cash on Delivery checkout</h1>
      </div>
      {searchParams.error ? (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {searchParams.error}
        </div>
      ) : null}
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <form action={placeOrder} className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="label" htmlFor="customerName">Name</label>
              <input className="input" id="customerName" name="customerName" defaultValue={user?.name} required />
            </div>
            <div className="space-y-2">
              <label className="label" htmlFor="customerEmail">Email</label>
              <input className="input" id="customerEmail" name="customerEmail" type="email" defaultValue={user?.email} required />
            </div>
            <div className="space-y-2">
              <label className="label" htmlFor="customerPhone">Phone</label>
              <input className="input" id="customerPhone" name="customerPhone" defaultValue={user?.phone ?? ""} required />
            </div>
            <div className="space-y-2">
              <label className="label" htmlFor="shippingCity">City</label>
              <input className="input" id="shippingCity" name="shippingCity" required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="label" htmlFor="shippingLine1">Shipping address</label>
              <input className="input" id="shippingLine1" name="shippingLine1" defaultValue={user?.address ?? ""} required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="label" htmlFor="notes">Order notes</label>
              <textarea className="input min-h-28" id="notes" name="notes" placeholder="Delivery instructions, preferred time, or landmark" />
            </div>
          </div>
          <SubmitButton>Place COD order</SubmitButton>
        </form>
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-black text-navy-950">Order summary</h2>
          <div className="mt-4 divide-y divide-slate-200">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-3 py-3">
                <img src={item.product.image} alt={item.product.name} className="h-14 w-14 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-navy-950">{item.product.name}</p>
                  <p className="text-xs text-slate-500">Qty {item.quantity}</p>
                </div>
                <p className="text-sm font-bold text-navy-950">{formatCurrency(Number(item.product.price) * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between text-base font-black text-navy-950">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
