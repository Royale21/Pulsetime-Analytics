"use client";

import { ErrorFallback } from "@/components/errors/ErrorFallback";

/** Segment-level boundary: a dashboard crash no longer takes down the shell. */
export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorFallback error={error} reset={reset} />;
}
