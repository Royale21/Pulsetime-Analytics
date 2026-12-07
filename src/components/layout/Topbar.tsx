"use client";

import { Button } from "@/components/ui/Button";
import { useUiStore } from "@/stores/ui.store";
import { APP_NAME } from "@/lib/constants";

export function Topbar() {
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);

  return (
    <header className="flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-4">
      <Button variant="ghost" onClick={toggleSidebar} aria-label="Toggle sidebar">
        ☰
      </Button>
      <span className="text-sm font-semibold text-slate-900">{APP_NAME}</span>
    </header>
  );
}
