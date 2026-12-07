"use client";

import { useMemo } from "react";
import type { TimePoint } from "@/types/analytics";

interface TrafficChartProps {
  data: TimePoint[];
}

/**
 * Deliberately lightweight SVG chart (zero deps).
 * This is the heavy component that MUST only be loaded via LazyTrafficChart
 * (next/dynamic). Swap internals for recharts/ECharts without touching callers:
 * the props contract stays the same.
 */
export function TrafficChart({ data }: TrafficChartProps) {
  const { polyline, max } = useMemo(() => {
    const m = Math.max(1, ...data.map((d) => d.visitors));
    const width = 640;
    const height = 192;
    const points = data
      .map((d, i) => {
        const x = data.length <= 1 ? 0 : (i / (data.length - 1)) * width;
        const y = height - (d.visitors / m) * height;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    return { polyline: points, max: m };
  }, [data]);

  if (data.length === 0) {
    return <p className="text-sm text-slate-400">No data for this range.</p>;
  }

  return (
    <figure>
      <svg
        viewBox="0 0 640 192"
        className="h-48 w-full"
        role="img"
        aria-label={`Visitors over time, peak ${max}`}
        preserveAspectRatio="none"
      >
        <polyline
          points={polyline}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="text-slate-800"
        />
      </svg>
      <figcaption className="mt-1 flex justify-between text-xs text-slate-400">
        <span>{data[0]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </figcaption>
    </figure>
  );
}

export default TrafficChart;
