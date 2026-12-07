import type { Metadata } from "next";
import { analyticsService } from "@/services/analytics.service";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { LazyTrafficChart } from "@/components/dashboard/LazyTrafficChart";
import { RealtimeFeed } from "@/components/dashboard/RealtimeFeed";
import { Card } from "@/components/ui/Card";
import type { DateRange } from "@/types/analytics";

export const metadata: Metadata = { title: "Dashboard" };

// Always fetch fresh analytics; opt out of static prerendering for this route.
export const dynamic = "force-dynamic";

interface DashboardPageProps {
  searchParams: Promise<{ range?: string }>;
}

function parseRange(value: string | undefined): DateRange {
  return value === "24h" || value === "30d" ? value : "7d";
}

/**
 * Server Component: fetches data (services layer), renders shell HTML.
 * Heavy chart is lazy-loaded client-side; KPIs stay server-rendered.
 * Route code-splitting is automatic in the App Router — each segment
 * under (dashboard)/ ships only its own JS.
 */
export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const { range: rawRange } = await searchParams;
  const range = parseRange(rawRange);
  const overview = await analyticsService.getOverview(range);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Overview</h1>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {overview.kpis.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
        <Card title="Visitors" className="xl:col-span-2">
          <LazyTrafficChart data={overview.series} />
        </Card>
        <RealtimeFeed />
      </div>

      <p className="text-xs text-slate-400">
        Generated at {overview.generatedAt} · range: {range}
      </p>
    </div>
  );
}
