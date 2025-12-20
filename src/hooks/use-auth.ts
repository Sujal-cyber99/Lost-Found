"use client";

import { createContext, useContext } from 'react';
import type { User as FirebaseUser } from "firebase/auth";

export type AuthContextType = {
  user: FirebaseUser | null;
  loading: boolean;
  signup: (name: string, email: string, pass: string) => Promise<FirebaseUser | null>;
  login: (email: string, pass: string) => Promise<FirebaseUser | null>;
  googleLogin: () => Promise<FirebaseUser | null>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
