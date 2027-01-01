import { query } from "@/lib/apollo/ApolloClient";
import { GET_CHARACTER } from "@/graphql/queries";
import { buildListUrl, parseStatus } from "@/lib/listUrl";
import { parsePage } from "@/lib/parsePage";
import { getStatusColor } from "@/lib/statusColors";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";

async function getCharacter(id: string) {
  const { data } = await query({
    query: GET_CHARACTER,
    variables: { id, withEpisodes: true },
  });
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
    description: `${character.species} · ${character.status} · ${character.location?.name || "-"}`,
    openGraph: { images: character.image ?? undefined },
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

  const episodes = (character.episode ?? []).filter(
    (ep): ep is NonNullable<typeof ep> & { id: string } => ep?.id != null,
  );

  const details = [
    {
      label: "Gatunek",
      value: character.species,
    },
    { label: "Płeć", value: character.gender },
    { label: "Pochodzenie", value: character.origin?.name ?? "-" },
    { label: "Lokalizacja", value: character.location?.name ?? "-" },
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
        {character.image ? (
          <Image
            width={256}
            height={256}
            preload
            className="w-64 h-64 rounded-xl object-cover shrink-0"
            src={character.image}
            alt={character.name ?? ""}
          />
        ) : (
          <div className="w-64 h-64 shrink-0 rounded-xl bg-zinc-800 flex items-center justify-center text-sm text-zinc-500">
            Brak zdjęcia
          </div>
        )}
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold">
            {character.name ?? "Nieznana postać"}
          </h1>
          <p className="text-sm text-zinc-400 flex items-center gap-2">
            <span
              className={`inline-block size-2 rounded-full ${getStatusColor(character.status)}`}
            />
            {character.status}
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            {details.map(({ label, value }) => (
              <Fragment key={label}>
                <dt className="text-zinc-400">{label}</dt>
                <dd>{value}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-3">
          Odcinki ({episodes.length})
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          {episodes.map((ep) => (
            <li
              key={ep.id}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-3"
            >
              <span className="block text-xs text-zinc-400">
                {ep.episode ?? "-"}
              </span>
              <span className="text-sm">{ep.name ?? "Bez tytułu"}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
