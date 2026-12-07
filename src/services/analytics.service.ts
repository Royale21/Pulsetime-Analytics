import { apiClient } from "./api-client";
import type { AnalyticsOverview, DateRange } from "@/types/analytics";
import type { TimePoint } from "@/types/analytics";

/**
 * Demo fallback so the scaffold runs standalone before a real API exists.
 * Remove `demoOverview` once NEXT_PUBLIC_API_URL points at a real backend.
 */
function demoOverview(range: DateRange): AnalyticsOverview {
  const points = range === "24h" ? 12 : 14;
  const series: TimePoint[] = Array.from({ length: points }, (_, i) => ({
    label: range === "24h" ? `${i}:00` : `Day ${i + 1}`,
    visitors: Math.round(800 + Math.sin(i / 2) * 320 + i * 18),
    conversions: Math.round(60 + Math.cos(i / 3) * 24 + i * 2),
  }));

  return {
    kpis: [
      { id: "visitors", label: "Visitors", value: 48210, deltaPercent: 12.4 },
      { id: "conversions", label: "Conversions", value: 3912, deltaPercent: 8.1 },
      { id: "revenue", label: "Revenue ($)", value: 128540, deltaPercent: -2.3 },
      { id: "bounce", label: "Bounce rate (%)", value: 34, deltaPercent: -1.2 },
    ],
    series,
    generatedAt: new Date().toISOString(),
  };
}

export const analyticsService = {
  async getOverview(range: DateRange): Promise<AnalyticsOverview> {
    try {
      return await apiClient.get<AnalyticsOverview>("/analytics/overview", {
        range,
      });
    } catch {
      // Offline/demo mode. Log at warn level (kept in production config).
      console.warn("[analytics] API unavailable, using demo data");
      return demoOverview(range);
    }
  },
};
