import Link from "next/link";
import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
  return (
    <section className="section grid min-h-[70vh] place-items-center py-12">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
        <h1 className="text-2xl font-black text-navy-950">Create account</h1>
        <p className="mt-2 text-sm text-slate-600">Create a customer account for COD checkout and order history.</p>
        <div className="mt-6">
          <RegisterForm />
        </div>
        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-accent-600 hover:text-accent-700">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
