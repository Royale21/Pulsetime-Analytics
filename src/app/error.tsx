"use client";

import { ErrorFallback } from "@/components/errors/ErrorFallback";

/** Route-segment error boundary (wraps layout/page below root). */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorFallback error={error} reset={reset} />;
}
