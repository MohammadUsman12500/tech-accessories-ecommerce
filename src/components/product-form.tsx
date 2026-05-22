import type { Category, Product } from "@prisma/client";
import { createProduct, updateProduct } from "@/actions/admin-actions";
import { SubmitButton } from "@/components/submit-button";

type ProductFormProps = {
  categories: Category[];
  product?: Product;
  error?: string;
};

export function ProductForm({ categories, product, error }: ProductFormProps) {
  const action = product ? updateProduct.bind(null, product.id) : createProduct;

  return (
    <form action={action} className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="label" htmlFor="name">Name</label>
          <input className="input" id="name" name="name" defaultValue={product?.name} required />
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="brand">Brand</label>
          <input className="input" id="brand" name="brand" defaultValue={product?.brand} required />
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="sku">SKU</label>
          <input className="input" id="sku" name="sku" defaultValue={product?.sku} required />
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="categoryId">Category</label>
          <select className="input" id="categoryId" name="categoryId" defaultValue={product?.categoryId} required>
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="price">Price</label>
          <input className="input" id="price" name="price" type="number" step="0.01" min="0" defaultValue={product ? Number(product.price) : ""} required />
        </div>
        <div className="space-y-2">
          <label className="label" htmlFor="stock">Stock</label>
          <input className="input" id="stock" name="stock" type="number" min="0" defaultValue={product?.stock ?? 0} required />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="label" htmlFor="image">Image URL</label>
          <input className="input" id="image" name="image" type="url" defaultValue={product?.image} required />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="label" htmlFor="description">Description</label>
          <textarea className="input min-h-32" id="description" name="description" defaultValue={product?.description} required />
        </div>
      </div>
      <label className="inline-flex items-center gap-3 text-sm font-semibold text-slate-700">
        <input type="checkbox" name="featured" defaultChecked={product?.featured} className="h-4 w-4 rounded border-slate-300 text-accent-500 focus:ring-accent-500" />
        Featured product
      </label>
      <div className="flex justify-end">
        <SubmitButton>{product ? "Update product" : "Create product"}</SubmitButton>
      </div>
    </form>
  );
}
