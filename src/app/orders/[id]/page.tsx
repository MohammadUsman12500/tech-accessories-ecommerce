import { notFound } from "next/navigation";
import { requireUser } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";

export const dynamic = "force-dynamic";

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const session = await requireUser();
  const order = await prisma.order.findFirst({
    where: { id: params.id, userId: session.user.id },
    include: { items: true }
  });

  if (!order) {
    notFound();
  }

  return (
    <section className="section py-10">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Order details</p>
            <h1 className="mt-1 text-3xl font-black text-navy-950">{order.orderNumber}</h1>
            <p className="mt-2 text-sm text-slate-600">Placed on {order.createdAt.toLocaleString()}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="divide-y divide-slate-200">
            {order.items.map((item) => (
              <div key={item.id} className="flex gap-4 py-4">
                <img src={item.image} alt={item.name} className="h-20 w-20 rounded-md object-cover" />
                <div className="flex-1">
                  <p className="font-bold text-navy-950">{item.name}</p>
                  <p className="mt-1 text-sm text-slate-500">Qty {item.quantity}</p>
                </div>
                <p className="font-bold text-navy-950">{formatCurrency(Number(item.price) * item.quantity)}</p>
              </div>
            ))}
          </div>
          <aside className="rounded-lg bg-slate-50 p-5">
            <h2 className="font-black text-navy-950">Delivery</h2>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <p>{order.customerName}</p>
              <p>{order.customerPhone}</p>
              <p>{order.shippingLine1}</p>
              <p>{order.shippingCity}</p>
              <p className="font-bold text-navy-950">{order.paymentMethod}</p>
            </div>
            <div className="mt-5 flex justify-between border-t border-slate-200 pt-4 text-lg font-black text-navy-950">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
