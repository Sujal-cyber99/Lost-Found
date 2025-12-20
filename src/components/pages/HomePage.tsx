
"use client";

import { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import { collection, getDocs, Timestamp, query, orderBy } from "firebase/firestore";
import { initializeFirebase } from "@/firebase";
import type { Item, ItemCategory, ItemStatus } from "@/lib/types";
import { FilterPanel } from "@/components/items/FilterPanel";
import { Card, CardContent } from "../ui/card";
import { Skeleton } from "../ui/skeleton";
import { ItemRowCard } from "../items/ItemRowCard";
import { Loader2 } from "lucide-react";

const ItemsMap = dynamic(() => import("@/components/map/ItemsMap").then(mod => mod.ItemsMap), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full" />,
});


export function HomePage() {
  const [initialItems, setInitialItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    query: "",
    category: "all" as ItemCategory | "all",
    status: "all" as ItemStatus | "all",
  });

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const { firestore } = initializeFirebase();
        const itemsCol = collection(firestore, "items");
        const q = query(itemsCol, orderBy("date", "desc"));
        const querySnapshot = await getDocs(q);
        const fetchedItems = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          const date = data.date instanceof Timestamp ? data.date.toDate() : new Date(data.date);
          return {
            id: doc.id,
            title: data.title,
            description: data.description,
            category: data.category,
            status: data.status,
            date: date,
            imageUrls: data.imageUrls || [],
            location: { lat: data.latitude, lng: data.longitude },
            latitude: data.latitude,
            longitude: data.longitude,
            userId: data.userId,
            userName: data.userName,
            contact: data.contact,
            userAvatarUrl: data.userAvatarUrl,
          } as Item;
        });
        setInitialItems(fetchedItems);
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const filteredItems = useMemo(() => {
    const items = initialItems.filter((item) => {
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

    // Sort by date descending (newest first)
    items.sort((a, b) => b.date.getTime() - a.date.getTime());
    
    // show all items except the last 9
    return items.slice(0, -9);

  }, [filters, initialItems]);
  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-muted-foreground" />
      </div>
    );
  }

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
