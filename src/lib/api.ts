import { collection, addDoc, getDocs, doc, getDoc, query, where, updateDoc, Timestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import type { Item, ItemStatus, ItemCategory, User } from "./types";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';


export async function getUserById(id: string): Promise<User | undefined> {
  const { firestore } = initializeFirebase();
  const userDocRef = doc(firestore, "users", id);
  try {
    const userDoc = await getDoc(userDocRef);
    return userDoc.exists() ? userDoc.data() as User : undefined;
  } catch (error) {
     errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
            path: userDocRef.path,
            operation: 'get',
        })
     );
     throw error;
  }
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
