export type DateRange = "24h" | "7d" | "30d";

export interface Kpi {
  id: string;
  label: string;
  value: number;
  /** e.g. 12.4 means +12.4% vs. previous period. */
  deltaPercent: number;
}

export interface TimePoint {
  label: string;
  visitors: number;
  conversions: number;
}

export interface RealtimePoint {
  /** ISO timestamp */
  ts: string;
  label: string;
  activeUsers: number;
}

export interface AnalyticsOverview {
  kpis: Kpi[];
  series: TimePoint[];
  generatedAt: string;
}
