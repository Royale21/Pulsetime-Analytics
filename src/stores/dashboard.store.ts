import { create } from "zustand";
import type { DateRange } from "@/types/analytics";

interface DashboardState {
  range: DateRange;
  setRange: (range: DateRange) => void;
}

export const useDashboardStore = create<DashboardState>()((set) => ({
  range: "7d",
  setRange: (range) => set({ range }),
}));
