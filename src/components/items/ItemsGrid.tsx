import type { Item } from "@/lib/types";
import { ItemCard } from "./ItemCard";

export function ItemsGrid({ items }: { items: Item[] }) {
  if (items.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-16">
        <p className="text-lg">No items found.</p>
        <p>Try adjusting your filters or check back later.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
