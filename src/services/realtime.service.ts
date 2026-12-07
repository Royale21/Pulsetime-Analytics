import { env } from "@/lib/env";
import type { RealtimePoint } from "@/types/analytics";

export type RealtimeListener = (point: RealtimePoint) => void;

/**
 * Framework-free realtime transport.
 * - If NEXT_PUBLIC_REALTIME_URL is set: opens a WebSocket and forwards JSON points.
 * - Otherwise: emits synthetic points so UI/stores can be developed offline.
 * Returns an unsubscribe function. No React/Zustand in here.
 */
export function subscribeToRealtime(listener: RealtimeListener): () => void {
  const url = env.NEXT_PUBLIC_REALTIME_URL;

  if (url && typeof WebSocket !== "undefined") {
    const socket = new WebSocket(url);
    socket.onmessage = (event: MessageEvent<string>) => {
      try {
        listener(JSON.parse(event.data) as RealtimePoint);
      } catch {
        console.warn("[realtime] malformed message ignored");
      }
    };
    socket.onerror = () => console.warn("[realtime] socket error");
    return () => socket.close();
  }

  let tick = 0;
  const timer = setInterval(() => {
    tick += 1;
    listener({
      ts: new Date().toISOString(),
      label: new Date().toLocaleTimeString("en-US", { hour12: false }),
      activeUsers: Math.round(120 + Math.sin(tick / 3) * 45 + tick % 7),
    });
  }, 1000);

  return () => clearInterval(timer);
}
