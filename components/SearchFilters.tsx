"use client";

import { buildListUrl } from "@/lib/listUrl";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Props = { name?: string; status?: string };

export default function SearchFilters({ name, status }: Props) {
  const router = useRouter();
  const [nameFilter, setNameFilter] = useState(name ?? "");
  const [statusFilter, setStatusFilter] = useState(status ?? "");

  const debouncedNameFilter = useDebouncedValue(nameFilter, 400);

  useEffect(() => {
    if (debouncedNameFilter !== (name ?? "") || statusFilter !== (status ?? ""))
      router.replace(
        buildListUrl({ name: debouncedNameFilter, status: statusFilter }),
      );
  }, [debouncedNameFilter, status, name, statusFilter, router]);

  return (
    <div className="mb-6 flex flex-col sm:flex-row gap-3">
      <input
        type="search"
        placeholder="Szukaj po imieniu…"
        aria-label="Szukaj po imieniu"
        className="flex-1 px-3 py-2 text-sm bg-zinc-900 border border-zinc-700 rounded-md placeholder:text-zinc-500 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
        value={nameFilter}
        onChange={(e) => setNameFilter(e.target.value)}
      />
      <select
        aria-label="Status"
        className="px-3 py-2 text-sm bg-zinc-900 border border-zinc-700 rounded-md focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="">Wszyscy</option>
        <option value="alive">Żywi</option>
        <option value="dead">Martwi</option>
        <option value="unknown">Nieznany</option>
      </select>
    </div>
  );
}
