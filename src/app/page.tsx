import { getItems } from "@/lib/api";
import { HomePage } from "@/components/pages/HomePage";

export default async function Home() {
  const items = await getItems();

  return (
    <div className="container mx-auto px-4 py-4 h-full">
      <HomePage initialItems={items} />
    </div>
  );
}
