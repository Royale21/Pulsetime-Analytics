"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useDashboardStore } from "@/stores/dashboard.store";
import type { DateRange } from "@/types/analytics";

const OPTIONS: Array<{ value: DateRange; label: string }> = [
  { value: "24h", label: "24 hours" },
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
];

/** Client leaf: updates Zustand state + URL param (server page re-fetches). */
export function RangeSwitcher() {
  const range = useDashboardStore((s) => s.range);
  const setRange = useDashboardStore((s) => s.setRange);
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const onSelect = (value: DateRange) => {
    setRange(value);
    startTransition(() => router.push(`/dashboard?range=${value}`));
  };

  return (
    <div className="flex gap-2">
      {OPTIONS.map((opt) => (
        <Button
          key={opt.value}
          variant={range === opt.value ? "primary" : "outline"}
          disabled={pending}
          onClick={() => onSelect(opt.value)}
        >
          {opt.label}
        </Button>
      ))}
    </div>
  );
}
