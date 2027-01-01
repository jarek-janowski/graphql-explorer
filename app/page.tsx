import CharacterList from "@/components/CharacterList";
import SearchFilters from "@/components/SearchFilters";
import { GET_STATS } from "@/graphql/queries";
import { parseStatus } from "@/lib/listUrl";
import { parsePage } from "@/lib/parsePage";
import { query } from "@/lib/apollo/ApolloClient";
import RandomCharacter from "@/components/RandomCharacter";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; name?: string; status?: string }>;
}) {
  const { data } = await query({ query: GET_STATS });
  const { page, name, status } = await searchParams;
  const parsedPage = parsePage(page);
  const parsedStatus = parseStatus(status);

  const stats = [
    { label: "Wszystkie postacie", value: data?.allCharacters?.info?.count },
    { label: "Żywe", value: data?.alive?.info?.count },
    { label: "Martwe", value: data?.dead?.info?.count },
    { label: "Odcinki", value: data?.episodes?.info?.count },
    { label: "Lokacje", value: data?.locations?.info?.count },
  ];

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Rick and Morty Explorer</h1>
      <dl className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400">
        {stats.map(({ label, value }) => (
          <div key={label} className="flex items-baseline gap-1.5">
            <dt>{label}:</dt>
            <dd className="font-semibold text-zinc-100">{value ?? "-"}</dd>
          </div>
        ))}
      </dl>
      <RandomCharacter allCharacters={data?.allCharacters?.info?.count} />
      <SearchFilters name={name} status={parsedStatus} />
      <CharacterList page={parsedPage} name={name} status={parsedStatus} />
    </main>
  );
}
