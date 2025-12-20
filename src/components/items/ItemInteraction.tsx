
"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import type { Item } from "@/lib/types";
import { Button } from "../ui/button";
import { useToast } from "@/hooks/use-toast";
import { updateItemStatus, awardPointsToUser } from "@/lib/api";
import { Loader2 } from "lucide-react";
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
} from "@/components/ui/alert-dialog"

export function ItemInteraction({ item }: { item: Item }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const isOwner = user?.uid === item.userId;

  const handleContact = () => {
    const contactName = item.userName || 'the poster';
    const toastTitle = item.status === 'found' ? `Contacting the person who found it` : `Contacting ${contactName}`;
    toast({
      title: toastTitle,
      description: `This is a mock action. In a real app, this would trigger a notification or an email.`,
    });
  };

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
        <Button className="w-full" variant="secondary" onClick={handleContact}>
          {buttonText}
        </Button>
      )}
    </div>
  );
}
