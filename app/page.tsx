import CharacterList from "@/components/CharacterList";
import { parsePage } from "@/lib/parsePage";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const parsedPage = parsePage(page);

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Rick and Morty Explorer</h1>
      <CharacterList page={parsedPage} />
    </main>
  );
}
