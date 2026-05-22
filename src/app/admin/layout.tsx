import { AdminNav } from "@/components/admin-nav";
import { requireAdmin } from "@/lib/access";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <section className="section py-10">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-accent-600">Admin</p>
        <h1 className="mt-1 text-3xl font-black text-navy-950">Store management</h1>
      </div>
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <AdminNav />
        <div>{children}</div>
      </div>
    </section>
  );
}
