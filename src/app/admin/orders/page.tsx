import { updateOrderStatus } from "@/actions/admin-actions";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";
import { SubmitButton } from "@/components/submit-button";

const statuses = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"] as const;

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({ searchParams }: { searchParams: { error?: string } }) {
  const orders = await prisma.order.findMany({
    include: { items: true, user: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-5">
        <h2 className="font-black text-navy-950">Orders</h2>
        <p className="mt-1 text-sm text-slate-500">Update fulfillment status for Cash on Delivery orders.</p>
        {searchParams.error ? (
          <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</div>
        ) : null}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">Order</th>
              <th className="px-5 py-3">Customer</th>
              <th className="px-5 py-3">Items</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Total</th>
              <th className="px-5 py-3">Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="px-5 py-4">
                  <p className="font-bold text-navy-950">{order.orderNumber}</p>
                  <p className="text-xs text-slate-500">{order.createdAt.toLocaleDateString()}</p>
                </td>
                <td className="px-5 py-4 text-slate-600">
                  <p>{order.customerName}</p>
                  <p className="text-xs">{order.customerPhone}</p>
                </td>
                <td className="px-5 py-4 text-slate-600">{order.items.length}</td>
                <td className="px-5 py-4"><StatusBadge status={order.status} /></td>
                <td className="px-5 py-4 text-right font-bold text-navy-950">{formatCurrency(order.total)}</td>
                <td className="px-5 py-4">
                  <form action={updateOrderStatus.bind(null, order.id)} className="flex min-w-64 gap-2">
                    <select name="status" defaultValue={order.status} className="input">
                      {statuses.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                    <SubmitButton className="px-3">Save</SubmitButton>
                  </form>
                </td>
              </tr>
            ))}
            {!orders.length ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-slate-500">No orders found.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
