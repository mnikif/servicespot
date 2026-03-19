"use client";
import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { MOCK_USER } from "@/lib/mock-data";
import type { Profile } from "@/types";

interface AuthContextValue {
  user: Profile | null;
  isPro: boolean;
  setUser: (user: Profile | null) => void;
  logout: () => void;
  updateProfile: (updates: Partial<Profile>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(MOCK_USER);

  const logout = useCallback(() => setUser(null), []);

  const updateProfile = useCallback((updates: Partial<Profile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isPro: user?.isPro ?? false,
        setUser,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
