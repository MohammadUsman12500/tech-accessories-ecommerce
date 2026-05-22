import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const customers = await prisma.user.findMany({
    where: { role: "USER" },
    include: {
      orders: true,
      _count: { select: { orders: true, cartItems: true, reviews: true } }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-5">
        <h2 className="font-black text-navy-950">Customers</h2>
        <p className="mt-1 text-sm text-slate-500">View registered customer activity.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">Customer</th>
              <th className="px-5 py-3">Phone</th>
              <th className="px-5 py-3">Orders</th>
              <th className="px-5 py-3">Cart</th>
              <th className="px-5 py-3 text-right">Lifetime value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {customers.map((customer) => {
              const total = customer.orders.reduce((sum, order) => sum + Number(order.total), 0);
              return (
                <tr key={customer.id}>
                  <td className="px-5 py-4">
                    <p className="font-bold text-navy-950">{customer.name}</p>
                    <p className="text-xs text-slate-500">{customer.email}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{customer.phone ?? "Not set"}</td>
                  <td className="px-5 py-4 font-bold text-navy-950">{customer._count.orders}</td>
                  <td className="px-5 py-4 text-slate-600">{customer._count.cartItems} item(s)</td>
                  <td className="px-5 py-4 text-right font-bold text-navy-950">{formatCurrency(total)}</td>
                </tr>
              );
            })}
            {!customers.length ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-slate-500">No customers found.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
