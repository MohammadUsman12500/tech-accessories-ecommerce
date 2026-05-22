import type { Category } from "@prisma/client";
import { SlidersHorizontal } from "lucide-react";

type ProductFiltersProps = {
  categories: Category[];
  brands: string[];
  current: {
    q?: string;
    category?: string;
    brand?: string;
    min?: string;
    max?: string;
  };
};

export function ProductFilters({ categories, brands, current }: ProductFiltersProps) {
  return (
    <form action="/products" className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <SlidersHorizontal className="h-4 w-4 text-accent-600" aria-hidden="true" />
        <h2 className="font-bold text-navy-950">Filters</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <div className="space-y-2">
          <label className="label" htmlFor="q">Search</label>
          <input id="q" name="q" defaultValue={current.q} className="input" placeholder="Product name or brand" />
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="category">Category</label>
          <select id="category" name="category" defaultValue={current.category ?? ""} className="input">
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="brand">Brand</label>
          <select id="brand" name="brand" defaultValue={current.brand ?? ""} className="input">
            <option value="">All brands</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <label className="label" htmlFor="min">Min</label>
            <input id="min" name="min" type="number" min="0" step="1" defaultValue={current.min} className="input" />
          </div>
          <div className="space-y-2">
            <label className="label" htmlFor="max">Max</label>
            <input id="max" name="max" type="number" min="0" step="1" defaultValue={current.max} className="input" />
          </div>
        </div>
        <button className="btn-primary w-full" type="submit">Apply filters</button>
      </div>
    </form>
  );
}
