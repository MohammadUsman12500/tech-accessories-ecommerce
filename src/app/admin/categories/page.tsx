import { Trash2 } from "lucide-react";
import { createCategory, deleteCategory } from "@/actions/admin-actions";
import { prisma } from "@/lib/prisma";
import { SubmitButton } from "@/components/submit-button";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage({ searchParams }: { searchParams: { error?: string } }) {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" }
  });

  return (
    <div className="grid gap-8 xl:grid-cols-[420px_1fr]">
      <form action={createCategory} className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-black text-navy-950">Add category</h2>
        {searchParams.error ? (
          <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</div>
        ) : null}
        <div className="mt-5 space-y-4">
          <div className="space-y-2">
            <label className="label" htmlFor="name">Name</label>
            <input className="input" id="name" name="name" required />
          </div>
          <div className="space-y-2">
            <label className="label" htmlFor="description">Description</label>
            <textarea className="input min-h-28" id="description" name="description" />
          </div>
          <SubmitButton>Create category</SubmitButton>
        </div>
      </form>

      <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-black text-navy-950">Categories</h2>
        </div>
        <div className="divide-y divide-slate-200">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="font-bold text-navy-950">{category.name}</p>
                <p className="mt-1 text-sm text-slate-500">{category.description}</p>
                <p className="mt-1 text-xs font-bold text-slate-500">{category._count.products} product(s)</p>
              </div>
              <form action={deleteCategory.bind(null, category.id)}>
                <button className="btn-secondary px-2 text-red-600" aria-label={`Delete ${category.name}`}>
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          ))}
          {!categories.length ? <p className="p-5 text-sm text-slate-500">No categories found.</p> : null}
        </div>
      </div>
    </div>
  );
}
