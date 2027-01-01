import { query } from "@/app/ApolloClient";
import { GET_CHARACTER } from "@/graphql/queries";
import { notFound } from "next/navigation";
import Link from "next/link";
import { DEFAULT_STATUS_COLOR, STATUS_COLORS } from "@/lib/statusColors";
import React from "react";
import { parsePage } from "@/lib/parsePage";
import type { Metadata } from "next";
import { buildListUrl, parseStatus } from "@/lib/listUrl";
import Image from "next/image";

async function getCharacter(id: string) {
  const { data } = await query({ query: GET_CHARACTER, variables: { id } });
  return data?.character;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const character = await getCharacter(id);
  if (!character) return { title: "Nie znaleziono postaci" };
  return {
    title: character.name,
    description: `${character.species} · ${character.status} · ${character.location.name}`,
    openGraph: { images: character.image },
  };
}

export default async function CharacterPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ page?: string; name?: string; status?: string }>;
}) {
  const { id } = await params;
  const { page, name, status } = await searchParams;
  const character = await getCharacter(id);

  const parsedPage = parsePage(page);
  const parsedStatus = parseStatus(status);

  if (!character) notFound();

  const details = [
    {
      label: "Gatunek",
      value: character.species,
    },
    { label: "Płeć", value: character.gender },
    { label: "Pochodzenie", value: character.origin.name },
    { label: "Lokalizacja", value: character.location.name },
  ];

  return (
    <main className="max-w-5xl mx-auto p-6 flex flex-col gap-8">
      <Link
        className="text-sm text-zinc-400 hover:text-zinc-200"
        href={buildListUrl({ page: parsedPage, name, status: parsedStatus })}
      >
        ← Wróć do listy
      </Link>
      <section className="flex flex-col md:flex-row gap-6">
        <Image
          width={256}
          height={256}
          preload
          className="w-64 h-64 rounded-xl object-cover shrink-0"
          src={character.image}
          alt={character.name}
        />
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold">{character.name}</h1>
          <p className="text-sm text-zinc-400 flex items-center gap-2">
            <span
              className={`inline-block size-2 rounded-full ${
                STATUS_COLORS[character.status.toLowerCase()] ??
                DEFAULT_STATUS_COLOR
              }`}
            />
            {character.status}
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            {details.map(({ label, value }) => (
              <React.Fragment key={label}>
                <dt className="text-zinc-400">{label}</dt>
                <dd>{value}</dd>
              </React.Fragment>
            ))}
          </dl>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-3">
          Odcinki ({character.episode.length})
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          {character.episode.map((ep) => (
            <li
              key={ep.id}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-3"
            >
              <span className="block text-xs text-zinc-400">{ep.episode}</span>
              <span className="text-sm">{ep.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
