export default function Loading() {
  return (
    <main className="max-w-5xl mx-auto p-6 flex flex-col gap-8">
      <div className="skeleton h-4 w-28 rounded" />
      <section className="flex flex-col md:flex-row gap-6">
        <div className="skeleton w-64 h-64 shrink-0 rounded-xl" />
        <div className="flex flex-col gap-3 flex-1">
          <div className="skeleton h-8 w-48 rounded" />
          <div className="skeleton h-4 w-20 rounded" />
          <div className="skeleton h-20 w-64 rounded" />
        </div>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-14 rounded-xl" />
        ))}
      </div>
    </main>
  );
}
