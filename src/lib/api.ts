
import { collection, addDoc, getDocs, doc, getDoc, query, where, updateDoc, Timestamp, increment } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import type { Item, ItemStatus, ItemCategory, User } from "./types";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';


export async function createItem(itemData: Omit<Item, 'id' | 'user' | 'date'> & { date: Date }): Promise<Item> {
   const { firestore, auth } = initializeFirebase();
   
   if (!auth.currentUser) {
        throw new Error("User must be logged in to create an item.");
   }

   const saveData = {
    ...itemData,
    date: Timestamp.fromDate(itemData.date),
    latitude: itemData.location.lat,
    longitude: itemData.location.lng,
    userId: auth.currentUser.uid,
    userName: auth.currentUser.displayName || auth.currentUser.email,
    userAvatarUrl: auth.currentUser.photoURL
   };
   // @ts-ignore
   delete saveData.location;

   const itemsCol = collection(firestore, "items");

    try {
        const docRef = await addDoc(itemsCol, saveData);
        return {
            id: docRef.id,
            ...itemData,
            date: itemData.date,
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

export function updateItemStatus(itemId: string, status: ItemStatus) {
  const { firestore } = initializeFirebase();
  const itemDocRef = doc(firestore, "items", itemId);
  const data = { status };
  
  updateDoc(itemDocRef, data).catch(error => {
     errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
            path: itemDocRef.path,
            operation: 'update',
            requestResourceData: data,
        })
     );
  });
}

export function awardPointsToUser(userId: string, points: number) {
    const { firestore } = initializeFirebase();
    const userDocRef = doc(firestore, "users", userId);
    const data = { points: increment(points) };

    updateDoc(userDocRef, data).catch(error => {
        errorEmitter.emit(
            'permission-error',
            new FirestorePermissionError({
                path: userDocRef.path,
                operation: 'update',
                requestResourceData: data,
            })
        );
    });
}
