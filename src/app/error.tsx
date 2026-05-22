"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="section py-20 text-center">
      <h1 className="text-3xl font-black text-navy-950">Something went wrong</h1>
      <p className="mx-auto mt-3 max-w-xl text-slate-600">
        The store could not load this view. Try again or return to the product catalog.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button onClick={reset} className="btn-primary" type="button">Try again</button>
        <Link href="/products" className="btn-secondary">Browse products</Link>
      </div>
    </div>
  );
}
