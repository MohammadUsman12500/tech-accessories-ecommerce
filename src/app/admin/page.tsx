import Link from "next/link";
import { DollarSign, Package, ShoppingBag, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [productCount, orderCount, customerCount, orders, revenue] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count({ where: { role: "USER" } }),
    prisma.order.findMany({
      include: { user: true, items: true },
      orderBy: { createdAt: "desc" },
      take: 6
    }),
    prisma.order.aggregate({ _sum: { total: true } })
  ]);

  const stats = [
    { label: "Revenue", value: formatCurrency(revenue._sum.total ?? 0), icon: DollarSign },
    { label: "Orders", value: orderCount.toString(), icon: ShoppingBag },
    { label: "Products", value: productCount.toString(), icon: Package },
    { label: "Customers", value: customerCount.toString(), icon: Users }
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <Icon className="h-6 w-6 text-accent-500" aria-hidden="true" />
              <p className="mt-4 text-sm font-semibold text-slate-500">{stat.label}</p>
              <p className="mt-1 text-2xl font-black text-navy-950">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <h2 className="font-black text-navy-950">Recent orders</h2>
          <Link href="/admin/orders" className="text-sm font-bold text-accent-600 hover:text-accent-700">Manage orders</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-5 py-4 font-bold text-navy-950">{order.orderNumber}</td>
                  <td className="px-5 py-4 text-slate-600">{order.customerName}</td>
                  <td className="px-5 py-4"><StatusBadge status={order.status} /></td>
                  <td className="px-5 py-4 text-right font-bold text-navy-950">{formatCurrency(order.total)}</td>
                </tr>
              ))}
              {!orders.length ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-slate-500">No orders yet.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
