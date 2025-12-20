import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import type { Item } from "@/lib/types";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { ItemStatusBadge } from "./ItemStatusBadge";

export function ItemRowCard({ item }: { item: Item }) {
  const imageUrl = item.imageUrls && item.imageUrls.length > 0 ? item.imageUrls[0] : "https://picsum.photos/seed/placeholder/200/200";

  return (
    <Card className="overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg">
        <Link href={`/items/${item.id}`} className="flex items-center gap-4">
            <div className="relative h-24 w-24 flex-shrink-0">
                <Image
                src={imageUrl}
                alt={item.title}
                fill
                className="object-cover"
                data-ai-hint="item image"
                />
            </div>
            <div className="py-2 pr-2">
                <h3 className="font-headline text-lg font-semibold leading-tight truncate">{item.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                    <ItemStatusBadge status={item.status} />
                    <time dateTime={item.date.toISOString()} className="text-xs text-muted-foreground">
                        {format(new Date(item.date), "PPP")}
                    </time>
                </div>
            </div>
        </Link>
    </Card>
  );
}
