import { getItems } from "@/lib/api";
import { HomePage } from "@/components/pages/HomePage";

export default async function Home() {
  const items = await getItems();

  return (
    <div className="container mx-auto px-4 py-8">
      <HomePage initialItems={items} />
    </div>
  );
}
