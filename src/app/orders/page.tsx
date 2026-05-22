import Link from "next/link";
import { requireUser } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/empty-state";
import { StatusBadge } from "@/components/status-badge";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const session = await requireUser();
  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <section className="section py-10">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Orders</p>
        <h1 className="mt-1 text-3xl font-black text-navy-950">Order history</h1>
      </div>
      {orders.length ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link key={order.id} href={`/orders/${order.id}`} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-accent-200 hover:shadow-soft md:grid-cols-[1fr_auto]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-black text-navy-950">{order.orderNumber}</h2>
                  <StatusBadge status={order.status} />
                </div>
                <p className="mt-2 text-sm text-slate-600">{order.items.length} item(s) / {order.createdAt.toLocaleDateString()}</p>
              </div>
              <p className="text-lg font-black text-navy-950">{formatCurrency(order.total)}</p>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState title="No orders yet" message="Your Cash on Delivery orders will appear here after checkout." href="/products" action="Start shopping" />
      )}
    </section>
  );
}
