"use client";

import { GET_CHARACTERS } from "@/graphql/queries";
import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import type { ComponentProps } from "react";

const STATUS_COLORS: Record<string, string> = {
  alive: "bg-emerald-500",
  dead: "bg-red-500",
};
const DEFAULT_STATUS_COLOR = "bg-zinc-500";

const NavigationButton = (props: ComponentProps<"button">) => {
  return (
    <button
      className="px-4 py-2 text-sm font-medium bg-zinc-900 border border-zinc-700 rounded-md enabled:hover:bg-zinc-800 enabled:hover:border-zinc-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
      type="button"
      {...props}
    />
  );
};

const CharacterList = () => {
  const [page, setPage] = useState(1);
  const { data, loading, error, previousData } = useQuery(GET_CHARACTERS, {
    variables: { page },
  });

  const charactersData = data ?? previousData;

  if (error) return <p className="text-red-600">Błąd: {error.message}</p>;
  if (!charactersData) return <p>Ładowanie…</p>;

  const { info, results } = charactersData.characters;

  return (
    <div>
      <ul
        className={`grid grid-cols-2 gap-4 md:grid-cols-4 ${loading ? "opacity-50" : ""}`}
      >
        {results.map((c) => (
          <li
            key={c.id}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 transition duration-150 hover:border-zinc-600 hover:-translate-y-0.5 "
          >
            <img
              src={c.image}
              alt={c.name}
              className="rounded"
              loading="lazy"
            />
            <p className="mt-2 font-semibold text-zinc-100">{c.name}</p>
            <p className="text-sm text-zinc-400">
              <span
                className={`inline-block size-2 rounded-full ${
                  STATUS_COLORS[c.status.toLowerCase()] ?? DEFAULT_STATUS_COLOR
                }`}
              />{" "}
              {c.status} · {c.species}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-4">
        <NavigationButton
          disabled={!info.prev || loading}
          onClick={() => info.prev && setPage(info.prev)}
        >
          ← Poprzednia
        </NavigationButton>
        <span className="text-zinc-400">
          Strona <span className="text-zinc-100 font-bold">{page} </span> z{" "}
          {info.pages}
        </span>
        <NavigationButton
          disabled={!info.next || loading}
          onClick={() => info.next && setPage(info.next)}
        >
          Następna →
        </NavigationButton>
      </div>
    </div>
  );
};

export default CharacterList;
