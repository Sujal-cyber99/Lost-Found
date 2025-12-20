"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import type { Item, ItemCategory, ItemStatus } from "@/lib/types";
import { FilterPanel } from "@/components/items/FilterPanel";
import { ItemsGrid } from "@/components/items/ItemsGrid";
import { Button } from "../ui/button";
import { Map, List } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

const ItemsMap = dynamic(() => import("@/components/map/ItemsMap").then(mod => mod.ItemsMap), {
  ssr: false,
  loading: () => <Skeleton className="h-[600px] w-full" />,
});

type View = "map" | "list";

export function HomePage({ initialItems }: { initialItems: Item[] }) {
  const [filters, setFilters] = useState({
    query: "",
    category: "all" as ItemCategory | "all",
    status: "all" as ItemStatus | "all",
  });

  const [view, setView] = useState<View>("list");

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
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <aside className="lg:col-span-1">
        <FilterPanel filters={filters} onFilterChange={setFilters} />
      </aside>

      <div className="lg:col-span-3 space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-headline">Latest Listings</h1>
            <div className="hidden sm:flex items-center gap-2">
                <Button variant={view === 'list' ? 'default' : 'outline'} onClick={() => setView('list')}>
                    <List className="mr-2 h-4 w-4"/>
                    List View
                </Button>
                <Button variant={view === 'map' ? 'default' : 'outline'} onClick={() => setView('map')}>
                    <Map className="mr-2 h-4 w-4" />
                    Map View
                </Button>
            </div>
        </div>

        {view === "list" && <ItemsGrid items={filteredItems} />}
        {view === "map" && (
            <Card>
                <CardContent className="p-2">
                    <div className="h-[600px] rounded-lg overflow-hidden">
                        <ItemsMap items={filteredItems} />
                    </div>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
