import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="section grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-black text-navy-950">Tech Accessories</p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
            Professional computer and mobile accessories with fast Cash on Delivery checkout.
          </p>
        </div>
        <div>
          <p className="font-semibold text-navy-950">Shop</p>
          <div className="mt-3 grid gap-2 text-sm text-slate-600">
            <Link href="/products" className="hover:text-accent-600">All products</Link>
            <Link href="/cart" className="hover:text-accent-600">Cart</Link>
            <Link href="/orders" className="hover:text-accent-600">Order history</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-navy-950">Support</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            COD orders are confirmed by phone before dispatch. Stock levels update after checkout.
          </p>
        </div>
      </div>
    </footer>
  );
}
