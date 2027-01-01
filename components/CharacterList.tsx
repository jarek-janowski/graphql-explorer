"use client";

import { CharacterFieldsFragment } from "@/gql/graphql";
import { GET_CHARACTERS } from "@/graphql/queries";
import { buildListUrl, buildQuery } from "@/lib/listUrl";
import { getStatusColor } from "@/lib/statusColors";
import { useQuery } from "@apollo/client/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

type Props = {
  page: number;
  name?: string;
  status?: string;
};

const NavigationButton = (props: ComponentProps<"button">) => {
  return (
    <button
      className="px-4 py-2 text-sm font-medium bg-zinc-900 border border-zinc-700 rounded-md enabled:hover:bg-zinc-800 enabled:hover:border-zinc-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
      type="button"
      {...props}
    />
  );
};

const CharacterList = ({ page, name, status }: Props) => {
  const { data, loading, error, previousData } = useQuery(GET_CHARACTERS, {
    variables: { page, filter: { name, status } },
  });
  const router = useRouter();

  const charactersData = data ?? previousData;

  if (error) return <p className="text-red-600">Błąd: {error.message}</p>;
  if (!charactersData) return <p>Ładowanie…</p>;

  const characters = (charactersData.characters?.results ?? []).filter(
    (c): c is CharacterFieldsFragment & { id: string } => c?.id != null,
  );

  const info = charactersData.characters?.info;

  if (!characters || characters.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-zinc-400">Brak wyników.</p>
        {page > 1 ? (
          <Link
            href={buildListUrl({ name, status })}
            className="text-sm text-emerald-400 hover:text-emerald-300"
          >
            ← Wróć na pierwszą stronę
          </Link>
        ) : null}
      </div>
    );
  }

  return (
    <div>
      <ul
        className={`grid grid-cols-2 gap-4 md:grid-cols-4 ${loading ? "opacity-50" : ""}`}
      >
        {characters.map((c, i) => (
          <li key={c.id}>
            <Link
              href={`/character/${c.id}${buildQuery({ page, name, status })}`}
              className="block h-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 transition duration-150 hover:border-zinc-600 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
            >
              {c.image ? (
                <Image
                  width={300}
                  height={300}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  loading={i < 4 ? "eager" : "lazy"}
                  src={c.image}
                  alt={c.name ?? ""}
                  className="rounded"
                />
              ) : (
                <div className="aspect-square w-full rounded bg-zinc-800 flex items-center justify-center text-xs text-zinc-500">
                  Brak zdjęcia
                </div>
              )}
              <p className="mt-2 font-semibold text-zinc-100">
                {c.name ?? "Nieznana postać"}
              </p>
              <p className="text-sm text-zinc-400">
                <span
                  className={`inline-block size-2 rounded-full ${getStatusColor(c.status)}`}
                />{" "}
                {c.status} · {c.species}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-4">
        <NavigationButton
          disabled={!info?.prev || loading}
          onClick={() =>
            info?.prev &&
            router.push(buildListUrl({ page: info.prev, name, status }))
          }
        >
          ← Poprzednia
        </NavigationButton>
        <span className="text-zinc-400">
          Strona <span className="font-bold text-zinc-100">{page}</span> z{" "}
          {info?.pages ?? "?"}
        </span>
        <NavigationButton
          disabled={!info?.next || loading}
          onClick={() =>
            info?.next &&
            router.push(buildListUrl({ page: info.next, name, status }))
          }
        >
          Następna →
        </NavigationButton>
      </div>
    </div>
  );
};

export default CharacterList;
