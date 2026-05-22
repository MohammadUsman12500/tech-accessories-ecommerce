import Link from "next/link";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <section className="section grid min-h-[70vh] place-items-center py-12">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
        <h1 className="text-2xl font-black text-navy-950">Sign in</h1>
        <p className="mt-2 text-sm text-slate-600">Access your cart, order history, and admin tools.</p>
        <div className="mt-6">
          <LoginForm />
        </div>
        <p className="mt-5 text-center text-sm text-slate-600">
          New customer?{" "}
          <Link href="/register" className="font-bold text-accent-600 hover:text-accent-700">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}
