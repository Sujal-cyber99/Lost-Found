"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import type { Item, ItemCategory, ItemStatus } from "@/lib/types";
import { FilterPanel } from "@/components/items/FilterPanel";
import { Card, CardContent } from "../ui/card";
import { Skeleton } from "../ui/skeleton";
import { ItemRowCard } from "../items/ItemRowCard";

const ItemsMap = dynamic(() => import("@/components/map/ItemsMap").then(mod => mod.ItemsMap), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});


export function HomePage({ initialItems }: { initialItems: Item[] }) {
  const [filters, setFilters] = useState({
    query: "",
    category: "all" as ItemCategory | "all",
    status: "all" as ItemStatus | "all",
  });

  const filteredItems = useMemo(() => {
    return initialItems.filter((item) => {
      const queryMatch =
        filters.query.length > 0
          ? item.title.toLowerCase().includes(filters.query.toLowerCase()) ||
            item.description.toLowerCase().includes(filters.query.toLowerCase())
          : true;
      const categoryMatch =
        filters.category !== "all" ? item.category === filters.category : true;
      const statusMatch =
        filters.status !== "all" ? item.status === filters.status : true;
      
      return queryMatch && categoryMatch && statusMatch;
    });
  }, [filters, initialItems]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
      <div className="lg:col-span-2 h-full">
        <Card className="h-full">
            <CardContent className="p-0 h-full">
                <ItemsMap items={filteredItems} />
            </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1 flex flex-col gap-6 h-full">
        <FilterPanel filters={filters} onFilterChange={setFilters} />
        <div className="flex-grow overflow-hidden">
            <h2 className="text-2xl font-headline mb-4">Listings</h2>
             <div className="h-full overflow-y-auto pr-2 space-y-4">
                {filteredItems.length > 0 ? (
                    filteredItems.map((item) => (
                        <ItemRowCard key={item.id} item={item} />
                    ))
                ) : (
                    <div className="text-center text-muted-foreground py-16">
                        <p className="text-lg">No items found.</p>
                        <p>Try adjusting your filters.</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}
