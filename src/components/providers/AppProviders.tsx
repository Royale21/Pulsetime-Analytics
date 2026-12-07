"use client";

import type { ReactNode } from "react";

/**
 * Client providers live here (Zustand needs no provider).
 * Add React Query / theme providers here as the app grows —
 * keep Server Components free of this file's client boundary creep
 * by only wrapping `children` at the root layout.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
