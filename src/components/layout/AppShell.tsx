"use client";

import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { useUiStore } from "@/stores/ui.store";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: ReactNode }) {
  const sidebarOpen = useUiStore((s) => s.sidebarOpen);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside
        className={cn(
          "border-r border-slate-200 bg-white transition-all",
          sidebarOpen ? "w-56" : "w-0 overflow-hidden border-r-0",
        )}
      >
        <Sidebar />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  );
}
