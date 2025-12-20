
"use client";

import { useEffect, useState, use } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import { format } from "date-fns";
import dynamic from "next/dynamic";
import { doc, getDoc, Timestamp } from "firebase/firestore";
import { initializeFirebase } from "@/firebase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ItemStatusBadge } from "@/components/items/ItemStatusBadge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import { MapPin, Calendar, User, Tag, Loader2 } from "lucide-react";
import { ItemInteraction } from "@/components/items/ItemInteraction";
import { Skeleton } from "@/components/ui/skeleton";
import type { Item } from "@/lib/types";

const ItemsMap = dynamic(() => import("@/components/map/ItemsMap").then(mod => mod.ItemsMap), {
  ssr: false,
  loading: () => <Skeleton className="h-80 w-full" />,
});

type ItemPageProps = {
  params: { id: string };
};

export default function ItemPage({ params }: ItemPageProps) {
  const { id } = use(params);
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      const { firestore } = initializeFirebase();
      const itemDocRef = doc(firestore, "items", id);
      const itemDoc = await getDoc(itemDocRef);

      if (itemDoc.exists()) {
        const itemData = itemDoc.data();
        const date = itemData.date instanceof Timestamp ? itemData.date.toDate() : new Date(itemData.date);
        
        setItem({ 
          id: itemDoc.id,
          title: itemData.title,
          description: itemData.description,
          category: itemData.category,
          status: itemData.status,
          date: date,
          imageUrls: itemData.imageUrls || [],
          location: { lat: itemData.latitude, lng: itemData.longitude },
          latitude: itemData.latitude,
          longitude: itemData.longitude,
          userId: itemData.userId,
          userName: itemData.userName,
          contact: itemData.contact,
          userAvatarUrl: itemData.userAvatarUrl,
        });

      } else {
        setItem(null);
      }
      setLoading(false);
    };

    if (id) {
      fetchItem();
    }
  }, [id]);

  if (loading) {
     return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }
  
  if (!item) {
    return notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl py-12">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-3xl md:text-4xl font-headline">{item.title}</CardTitle>
            <ItemStatusBadge status={item.status} />
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <Carousel className="w-full">
            <CarouselContent>
              {(item.imageUrls || []).map((img, index) => (
                <CarouselItem key={index}>
                  <div className="relative h-96 w-full rounded-lg overflow-hidden">
                    <Image src={img} alt={`${item.title} image ${index + 1}`} fill className="object-cover" data-ai-hint="item image"/>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {(item.imageUrls || []).length > 1 && (
                <>
                    <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2"/>
                    <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2"/>
                </>
            )}
          </Carousel>
          
          <div className="prose prose-lg max-w-none text-foreground">
            <p>{item.description}</p>
          </div>

          <Separator />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-muted rounded-full">
                <Calendar className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold">{item.status === 'lost' ? 'Date Lost' : 'Date Found'}</p>
                <p className="text-muted-foreground">{format(new Date(item.date), 'MMMM d, yyyy')}</p>
              </div>
            </div>
             <div className="flex items-center gap-3">
              <div className="p-3 bg-muted rounded-full">
                <Tag className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold">Category</p>
                <p className="text-muted-foreground capitalize">{item.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-muted rounded-full">
                <User className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold">Posted by</p>
                <p className="text-muted-foreground">{item.userName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-muted rounded-full">
                <MapPin className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-muted-foreground">See map below</p>
              </div>
            </div>
          </div>
          
          <div className="h-80 w-full rounded-lg overflow-hidden border relative z-0">
            <ItemsMap items={[item]} />
          </div>
          
          <ItemInteraction item={item} />

        </CardContent>
      </Card>
    </div>
  );
}
