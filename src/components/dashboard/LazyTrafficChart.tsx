"use client";

import dynamic from "next/dynamic";
import { ChartFallback } from "@/components/charts/ChartFallback";

/**
 * Lazy-loading boundary: TrafficChart is code-split out of the initial
 * bundle and only fetched when a dashboard actually renders it.
 * `ssr: false` is legal here because this file is a Client Component.
 */
export const LazyTrafficChart = dynamic(
  () => import("@/components/charts/TrafficChart"),
  { ssr: false, loading: () => <ChartFallback /> },
);
