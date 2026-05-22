export default function Loading() {
  return (
    <div className="section py-16">
      <div className="h-8 w-56 animate-pulse rounded bg-slate-200" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-80 animate-pulse rounded-lg bg-slate-200" />
        ))}
      </div>
    </div>
  );
}
