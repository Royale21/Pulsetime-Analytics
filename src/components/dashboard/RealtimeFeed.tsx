"use client";

import { useRealtimeSocket } from "@/hooks/useRealtimeSocket";
import { useRealtimeStore } from "@/stores/realtime.store";
import { Card } from "@/components/ui/Card";
import { formatNumber } from "@/lib/utils";

export function RealtimeFeed() {
  useRealtimeSocket(true);
  const points = useRealtimeStore((s) => s.points);
  const connected = useRealtimeStore((s) => s.connected);

  return (
    <Card title="Live activity">
      <p className="mb-2 text-xs text-slate-400">
        {connected ? "Connected" : "Disconnected"} · {points.length} events
      </p>
      <ul className="space-y-1 text-sm">
        {[...points].reverse().slice(0, 8).map((p) => (
          <li
            key={`${p.ts}-${p.label}`}
            className="flex justify-between border-b border-slate-100 py-1 last:border-0"
          >
            <span className="text-slate-400">{p.label}</span>
            <span className="font-medium text-slate-800">
              {formatNumber(p.activeUsers)} users
            </span>
          </li>
        ))}
        {points.length === 0 ? (
          <li className="text-slate-400">Waiting for events…</li>
        ) : null}
      </ul>
    </Card>
  );
}
