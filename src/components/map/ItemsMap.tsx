"use client";

import { Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import type { Item } from "@/lib/types";
import { useRouter } from "next/navigation";

export function ItemsMap({ items }: { items: Item[] }) {
  const router = useRouter();

  if (!items || items.length === 0) {
    return (
      <div className="flex items-center justify-center h-full bg-muted-foreground/10 rounded-lg">
        <p className="text-muted-foreground">No items to display on the map.</p>
      </div>
    );
  }
  
  const center = items.length > 0 ? items[0].location : { lat: 40.7128, lng: -74.0060 };

  return (
    <Map
      defaultCenter={center}
      defaultZoom={9}
      gestureHandling={"greedy"}
      disableDefaultUI={true}
      mapId="finderskeepers_map"
    >
      {items.map((item) => (
        <AdvancedMarker
          key={item.id}
          position={item.location}
          onClick={() => router.push(`/items/${item.id}`)}
        >
          <div
            className={`h-6 w-6 rounded-full border-2 border-white shadow-lg cursor-pointer transition-transform hover:scale-110
              ${item.status === "lost" ? "bg-red-500" : ""}
              ${item.status === "found" ? "bg-green-500" : ""}
              ${item.status === "resolved" ? "bg-gray-500" : ""}`}
            title={item.title}
          />
        </AdvancedMarker>
      ))}
    </Map>
  );
}
