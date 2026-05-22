import Link from "next/link";
import { PackageSearch } from "lucide-react";

type EmptyStateProps = {
  title: string;
  message: string;
  href?: string;
  action?: string;
};

export function EmptyState({ title, message, href, action }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <PackageSearch className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
      <h2 className="mt-4 text-lg font-bold text-navy-950">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{message}</p>
      {href && action ? (
        <Link href={href} className="btn-primary mt-6">
          {action}
        </Link>
      ) : null}
    </div>
  );
}
