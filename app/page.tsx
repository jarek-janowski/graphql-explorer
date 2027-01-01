import CharacterList from "@/components/CharacterList";
import SearchFilters from "@/components/SearchFilters";
import { parseStatus } from "@/lib/listUrl";
import { parsePage } from "@/lib/parsePage";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; name?: string; status?: string }>;
}) {
  const { page, name, status } = await searchParams;
  const parsedPage = parsePage(page);
  const parsedStatus = parseStatus(status);

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Rick and Morty Explorer</h1>
      <SearchFilters name={name} status={parsedStatus} />
      <CharacterList page={parsedPage} name={name} status={parsedStatus} />
    </main>
  );
}
