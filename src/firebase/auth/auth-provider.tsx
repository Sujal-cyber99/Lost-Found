
"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  GoogleAuthProvider,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc }from "firebase/firestore";
import { useFirebase } from "@/firebase/provider";
import { AuthContext, AuthContextType } from "@/hooks/use-auth";
import type { FirebaseUser } from "@/lib/types";
import { initializeFirebase as getFirebase } from "@/firebase";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { auth, firestore } = getFirebase();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);
  
  const createUserDocument = useCallback(async (user: FirebaseUser, name?: string) => {
    if (!firestore) return;
    const userRef = doc(firestore, "users", user.uid);
    const userData = {
      id: user.uid,
      email: user.email,
      name: name || user.displayName || user.email,
      avatarUrl: user.photoURL || `https://i.pravatar.cc/150?u=${user.uid}`,
      points: 100,
    };
    
    setDoc(userRef, userData, { merge: true }).catch((error) => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: userRef.path,
          operation: 'write',
          requestResourceData: userData,
        })
      );
    });
  }, [firestore]);


  const login: AuthContextType["login"] = async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  };
  
  const googleLogin: AuthContextType["googleLogin"] = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    await createUserDocument(result.user);
    return result.user;
  };

  const signup: AuthContextType["signup"] = async (name, email, password) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });
    await createUserDocument(userCredential.user, name);
    // Manually refetch the user to get the updated profile
    await userCredential.user.reload();
    const updatedUser = auth.currentUser;
    setUser(updatedUser); // Update state
    return updatedUser;
  };

  const logout: AuthContextType["logout"] = async () => {
    await signOut(auth);
  };

  const authContextValue: AuthContextType = {
    user,
    loading,
    login,
    googleLogin,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
}
