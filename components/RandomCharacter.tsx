"use client";

import { GET_CHARACTER } from "@/graphql/queries";
import { randomInt } from "@/lib/random";
import { useLazyQuery } from "@apollo/client/react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  allCharacters?: number | null;
};

export default function RandomCharacter({ allCharacters }: Props) {
  const [loadCharacter, { data, loading, error }] = useLazyQuery(GET_CHARACTER);

  return (
    <div className="mb-6 flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-3">
      <button
        type="button"
        className="px-4 py-2 text-sm font-medium bg-zinc-800 border border-zinc-700 rounded-md hover:bg-zinc-700 transition-colors disabled:opacity-40 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
        disabled={!allCharacters || loading}
        onClick={() => {
          if (!allCharacters) return;
          loadCharacter({
            variables: {
              id: randomInt(1, allCharacters),
              withEpisodes: false,
            },
          });
        }}
      >
        Wylosuj postać
      </button>

      {loading && <p className="text-sm text-zinc-500">Losuję…</p>}

      {error && (
        <p className="text-sm text-red-400">Nie udało się wylosować postaci.</p>
      )}

      {data?.character?.id && (
        <Link
          href={`/character/${data.character.id}`}
          className="flex items-center gap-3 hover:text-emerald-400"
        >
          {data.character.image && (
            <Image
              src={data.character.image}
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full object-cover"
            />
          )}

          <span className="font-semibold">
            {data.character.name ?? "Nieznana postać"}
          </span>
        </Link>
      )}
    </div>
  );
}
