import { create } from "zustand";
import type { RealtimePoint } from "@/types/analytics";

const MAX_POINTS = 60;

interface RealtimeState {
  points: RealtimePoint[];
  connected: boolean;
  push: (point: RealtimePoint) => void;
  setConnected: (connected: boolean) => void;
  clear: () => void;
}

export const useRealtimeStore = create<RealtimeState>()((set) => ({
  points: [],
  connected: false,
  push: (point) =>
    set((s) => ({ points: [...s.points.slice(-(MAX_POINTS - 1)), point] })),
  setConnected: (connected) => set({ connected }),
  clear: () => set({ points: [], connected: false }),
}));
