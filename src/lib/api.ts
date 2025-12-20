import { collection, addDoc, getDocs, doc, getDoc, query, where, updateDoc, Timestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import type { Item, ItemStatus, ItemCategory, User } from "./types";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

// This function can remain as it doesn't depend on an initialized client-side firestore instance.
// However, for consistency, we'll get firestore inside the functions that need it.

export async function getUserById(id: string): Promise<User | undefined> {
  const { firestore } = initializeFirebase();
  const userDocRef = doc(firestore, "users", id);
  const userDoc = await getDoc(userDocRef);
  return userDoc.exists() ? userDoc.data() as User : undefined;
}

export async function createItem(itemData: Omit<Item, 'id' | 'user' | 'date'> & { date: Date, userId: string, images: string[] }): Promise<Item> {
   const { firestore } = initializeFirebase();
   const itemsCol = collection(firestore, "items");
   
   const saveData = {
    ...itemData,
    date: Timestamp.fromDate(itemData.date),
    latitude: itemData.location.lat,
    longitude: itemData.location.lng,
   };
   // @ts-ignore
   delete saveData.location;

    try {
        const docRef = await addDoc(itemsCol, saveData);
        return {
            id: docRef.id,
            ...itemData,
        };
    } catch (error) {
        errorEmitter.emit(
            'permission-error',
            new FirestorePermissionError({
                path: itemsCol.path,
                operation: 'create',
                requestResourceData: saveData,
            })
        );
        // Re-throw the error or handle it as needed
        throw error;
    }
}

export async function updateItemStatus(itemId: string, status: ItemStatus): Promise<void> {
  const { firestore } = initializeFirebase();
  const itemDocRef = doc(firestore, "items", itemId);
  await updateDoc(itemDocRef, { status });
}
