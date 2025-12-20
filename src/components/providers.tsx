"use client";

import React, { useState, useEffect } from "react";
import { APIProvider } from "@vis.gl/react-google-maps";
import { AuthContext } from "@/hooks/use-auth";
import type { User } from "@/lib/types";

// Mock user data for scaffolding
const mockUser: User = {
  id: "user-1",
  name: "Alex Doe",
  email: "alex@example.com",
  avatarUrl: "https://i.pravatar.cc/150?u=alex",
};

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for an existing session
    const sessionUser = sessionStorage.getItem("user");
    if (sessionUser) {
      setUser(JSON.parse(sessionUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, pass: string): Promise<User | null> => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
    if (email === "user@example.com" && pass === "password") {
      sessionStorage.setItem("user", JSON.stringify(mockUser));
      setUser(mockUser);
      setLoading(false);
      return mockUser;
    }
    setLoading(false);
    return null;
  };

  const googleLogin = async (): Promise<User | null> => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    sessionStorage.setItem("user", JSON.stringify(mockUser));
    setUser(mockUser);
    setLoading(false);
    return mockUser;
  };

  const signup = async (name: string, email: string, pass: string): Promise<User | null> => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    const newUser = { ...mockUser, name, email };
    sessionStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
    setLoading(false);
    return newUser;
  };

  const logout = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 200));
    sessionStorage.removeItem("user");
    setUser(null);
    setLoading(false);
  };

  const authContextValue = {
    user,
    login,
    googleLogin,
    signup,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
        {children}
      </APIProvider>
    </AuthContext.Provider>
  );
}
