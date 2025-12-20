
"use client";

import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { initializeFirebase } from "@/firebase";
import { useAuth } from "@/hooks/use-auth";
import type { Item, User } from "@/lib/types";
import { Button } from "../ui/button";
import { useToast } from "@/hooks/use-toast";
import { updateItemStatus, awardPointsToUser } from "@/lib/api";
import { Loader2, Mail, User as UserIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ItemInteraction({ item }: { item: Item }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [poster, setPoster] = useState<User | null>(null);
  const isOwner = user?.uid === item.userId;

  useEffect(() => {
    const fetchPoster = async () => {
      if (item.userId) {
        const { firestore } = initializeFirebase();
        const userDocRef = doc(firestore, "users", item.userId);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setPoster(userDoc.data() as User);
        }
      }
    };
    fetchPoster();
  }, [item.userId]);

  const handleMarkAsResolved = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await updateItemStatus(item.id, 'resolved');
      awardPointsToUser(user.uid, 100);
      toast({
        title: "Item Resolved!",
        description: "You've marked this item as resolved and earned 100 points."
      });
      router.refresh();
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update item status."
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user || item.status === 'resolved') return null;

  const buttonText = item.status === 'found' ? 'Contact the person who found' : 'Contact Owner';

  return (
    <div className="pt-6">
      {isOwner ? (
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Mark as Resolved
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action will mark the item as resolved and cannot be undone. You will be awarded 100 points.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleMarkAsResolved}>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ) : (
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full" variant="secondary">
              {buttonText}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Contact Information</DialogTitle>
              <DialogDescription>
                You can reach out to the person who posted this item using the details below.
              </DialogDescription>
            </DialogHeader>
            {poster ? (
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-4">
                  <UserIcon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">Name</p>
                    <p className="text-muted-foreground">{poster.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">{poster.email}</p>
                  </div>
                </div>
              </div>
            ) : (
                <div className="flex justify-center items-center h-24">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
