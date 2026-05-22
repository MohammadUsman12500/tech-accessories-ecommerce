import Link from "next/link";
import { getServerSession } from "next-auth";
import { Laptop, Search, ShoppingCart, ShieldCheck, UserRound } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SignOutButton } from "@/components/sign-out-button";

export async function Header() {
  const session = await getServerSession(authOptions);
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    take: 5
  });
  const cartCount = session?.user
    ? await prisma.cartItem.aggregate({
        where: { userId: session.user.id },
        _sum: { quantity: true }
      })
    : null;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="section flex min-h-16 items-center gap-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-black tracking-tight text-navy-950">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-navy-900 text-white">
            <Laptop className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="hidden text-lg sm:inline">Tech Accessories</span>
        </Link>

        <form action="/products" className="relative hidden flex-1 md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            name="q"
            className="input pl-9"
            placeholder="Search keyboards, chargers, hubs..."
            aria-label="Search products"
          />
        </form>

        <nav className="ml-auto flex items-center gap-1">
          <Link className="hidden rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy-900 lg:inline-flex" href="/products">
            Products
          </Link>
          {categories.slice(0, 2).map((category) => (
            <Link
              key={category.id}
              className="hidden rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy-900 xl:inline-flex"
              href={`/categories/${category.slug}`}
            >
              {category.name}
            </Link>
          ))}
          {session?.user.role === "ADMIN" ? (
            <Link className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy-900" href="/admin">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Admin
            </Link>
          ) : null}
          <Link className="relative inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy-900" href="/cart">
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount?._sum.quantity ? (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-500 px-1 text-xs font-bold text-white">
                {cartCount._sum.quantity}
              </span>
            ) : null}
          </Link>
          {session?.user ? (
            <>
              <Link className="hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy-900 sm:inline-flex" href="/orders">
                <UserRound className="h-4 w-4" aria-hidden="true" />
                Orders
              </Link>
              <SignOutButton />
            </>
          ) : (
            <Link className="btn-primary" href="/login">
              Sign in
            </Link>
          )}
        </nav>
      </div>
      <div className="section pb-3 md:hidden">
        <form action="/products" className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input name="q" className="input pl-9" placeholder="Search products..." aria-label="Search products" />
        </form>
      </div>
    </header>
  );
}
