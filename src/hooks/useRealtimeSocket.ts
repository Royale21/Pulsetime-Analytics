"use client";

import { useEffect } from "react";
import { subscribeToRealtime } from "@/services/realtime.service";
import { useRealtimeStore } from "@/stores/realtime.store";

/**
 * Bridges services/realtime.service.ts -> stores/realtime.store.ts.
 * Components should read the store, never open sockets themselves.
 */
export function useRealtimeSocket(enabled = true): void {
  const push = useRealtimeStore((s) => s.push);
  const setConnected = useRealtimeStore((s) => s.setConnected);
  const clear = useRealtimeStore((s) => s.clear);

  useEffect(() => {
    if (!enabled) return;
    setConnected(true);
    const unsubscribe = subscribeToRealtime(push);
    return () => {
      unsubscribe();
      clear();
    };
  }, [enabled, push, setConnected, clear]);
}
