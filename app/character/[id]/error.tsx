"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <section className="flex flex-col items-start gap-3 rounded-xl border border-red-900/60 bg-red-950/30 p-6">
        <h1 className="text-2xl font-bold">Coś poszło nie tak</h1>
        <p className="text-sm text-zinc-400">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="px-4 py-2 text-sm font-medium bg-zinc-900 border border-zinc-700 rounded-md hover:bg-zinc-800 hover:border-zinc-500 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
        >
          Spróbuj ponownie
        </button>
      </section>
    </main>
  );
}
