import Link from "next/link";
import Image from "next/image";
import { formatDistanceToNow } from "date-fns";
import type { Item } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ItemStatusBadge } from "./ItemStatusBadge";
import { MapPin } from "lucide-react";

export function ItemCard({ item }: { item: Item }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
      <CardHeader className="p-0">
        <Link href={`/items/${item.id}`} className="block">
          <div className="relative h-48 w-full">
            <Image
              src={item.imageUrls[0]}
              alt={item.title}
              fill
              className="object-cover"
              data-ai-hint="item image"
            />
             <div className="absolute top-2 right-2">
                <ItemStatusBadge status={item.status} />
             </div>
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Link href={`/items/${item.id}`}>
            <CardTitle className="font-headline text-xl mb-2 line-clamp-2">{item.title}</CardTitle>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-3">{item.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center text-sm text-muted-foreground">
        <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1"/>
            <span>Near you</span>
        </div>
        <time dateTime={item.date.toISOString()}>
          {formatDistanceToNow(new Date(item.date), { addSuffix: true })}
        </time>
      </CardFooter>
    </Card>
  );
}
