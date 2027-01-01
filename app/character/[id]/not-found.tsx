import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-5xl mx-auto p-6 flex flex-col items-start gap-3">
      <h1 className="text-2xl font-bold">Nie ma takiej postaci</h1>
      <p className="text-zinc-400">Sprawdź adres albo wróć do listy.</p>
      <Link
        href="/"
        className="text-sm text-emerald-400 hover:text-emerald-300"
      >
        ← Wróć do listy
      </Link>
    </main>
  );
}
