"use client";

import { Button } from "@/components/ui/Button";

interface ErrorFallbackProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Shared by route-level and global error boundaries. */
export function ErrorFallback({ error, reset }: ErrorFallbackProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="text-lg font-semibold text-slate-900">
        Something went wrong
      </h1>
      <p className="max-w-md text-sm text-slate-500">{error.message}</p>
      {error.digest ? (
        <p className="text-xs text-slate-400">Reference: {error.digest}</p>
      ) : null}
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
