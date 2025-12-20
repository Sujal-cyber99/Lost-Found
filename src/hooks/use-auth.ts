"use client";

import { createContext, useContext } from 'react';
import type { User } from '@/lib/types';

export type AuthContextType = {
  user: User | null;
  login: (email: string, pass: string) => Promise<User | null>;
  googleLogin: () => Promise<User | null>;
  signup: (name: string, email: string, pass: string) => Promise<User | null>;
  logout: () => Promise<void>;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
