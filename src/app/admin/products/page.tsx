import Link from "next/link";
import { Edit, Plus, Trash2 } from "lucide-react";
import { deleteProduct } from "@/actions/admin-actions";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-5">
        <div>
          <h2 className="font-black text-navy-950">Products</h2>
          <p className="mt-1 text-sm text-slate-500">Add, edit, delete, and manage stock.</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add product
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">Product</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Price</th>
              <th className="px-5 py-3">Stock</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="h-12 w-12 rounded-md object-cover" />
                    <div>
                      <p className="font-bold text-navy-950">{product.name}</p>
                      <p className="text-xs text-slate-500">{product.brand} / {product.sku}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-slate-600">{product.category.name}</td>
                <td className="px-5 py-4 font-bold text-navy-950">{formatCurrency(product.price)}</td>
                <td className="px-5 py-4">
                  <span className={product.stock < 10 ? "font-bold text-red-600" : "font-bold text-slate-700"}>{product.stock}</span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/products/${product.id}/edit`} className="btn-secondary px-2" aria-label={`Edit ${product.name}`}>
                      <Edit className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <form action={deleteProduct.bind(null, product.id)}>
                      <button className="btn-secondary px-2 text-red-600" aria-label={`Delete ${product.name}`}>
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!products.length ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-slate-500">No products found.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
