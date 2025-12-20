
"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { updateItemStatus } from "@/lib/api";
import type { Item, ItemStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { ITEM_STATUSES } from "@/lib/constants";
import { ItemStatusBadge } from "@/components/items/ItemStatusBadge";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { collection, query, where, getDocs, Timestamp } from "firebase/firestore";
import { initializeFirebase } from "@/firebase";

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push("/login");
      return;
    }

    const fetchItems = async () => {
      setLoading(true);
      const { firestore } = initializeFirebase();
      const itemsCol = collection(firestore, "items");
      const q = query(itemsCol, where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const userItems = querySnapshot.docs.map(doc => {
          const itemData = doc.data() as Item;
          const date = itemData.date instanceof Timestamp ? itemData.date.toDate() : new Date(itemData.date);
          return { ...itemData, id: doc.id, date, location: { lat: itemData.latitude, lng: itemData.longitude } } as Item
      });
      setItems(userItems);
      setLoading(false);
    };

    fetchItems();
  }, [user, authLoading, router]);

  const handleStatusChange = async (itemId: string, status: ItemStatus) => {
    const originalItems = [...items];
    
    // Optimistic update
    setItems(items.map(item => item.id === itemId ? { ...item, status } : item));

    try {
      await updateItemStatus(itemId, status);
       toast({ title: "Success", description: "Item status updated." });
    } catch (error) {
      // Revert on failure
      setItems(originalItems);
      toast({ variant: "destructive", title: "Error", description: "Failed to update status." });
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline">My Profile</h1>
        <p className="text-muted-foreground mt-2">Manage your posted items.</p>
      </div>

      {items.length === 0 ? (
        <Card className="text-center py-16">
          <CardHeader>
            <CardTitle>No Items Posted Yet</CardTitle>
            <CardDescription>You haven&apos;t posted any lost or found items.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/items/post">Post Your First Item</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {items.map(item => (
            <Card key={item.id} className="flex flex-col md:flex-row items-center">
              <Link href={`/items/${item.id}`} className="block w-full md:w-48 h-48 md:h-full flex-shrink-0">
                  <Image 
                    src={item.images[0]} 
                    alt={item.title} 
                    width={192} height={192} 
                    className="object-cover w-full h-full rounded-t-lg md:rounded-l-lg md:rounded-t-none" 
                    data-ai-hint="item image"
                   />
              </Link>
              <div className="p-6 flex-grow w-full">
                <div className="flex justify-between items-start mb-2">
                    <Link href={`/items/${item.id}`}>
                        <h3 className="text-xl font-headline hover:underline">{item.title}</h3>
                    </Link>
                    <ItemStatusBadge status={item.status} />
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-4">
                  <p className="text-xs text-muted-foreground">
                    Posted on {format(new Date(item.date), 'PPP')}
                  </p>
                  <div className="w-full sm:w-48">
                    <Select
                      value={item.status}
                      onValueChange={(value: ItemStatus) => handleStatusChange(item.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Change status" />
                      </SelectTrigger>
                      <SelectContent>
                        {ITEM_STATUSES.map(s => (
                          <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
