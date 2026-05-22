import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section py-20 text-center">
      <h1 className="text-3xl font-black text-navy-950">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
      <Link href="/" className="btn-primary mt-6">Go home</Link>
    </div>
  );
}
