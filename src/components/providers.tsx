"use client";

import React from "react";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { AuthProvider } from "@/firebase/auth/auth-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <AuthProvider>{children}</AuthProvider>
    </FirebaseClientProvider>
  );
}
