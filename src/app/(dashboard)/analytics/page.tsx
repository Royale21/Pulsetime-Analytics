import type { Metadata } from "next";
import { analyticsService } from "@/services/analytics.service";
import { LazyTrafficChart } from "@/components/dashboard/LazyTrafficChart";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Analytics" };
export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const overview = await analyticsService.getOverview("30d");

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Analytics</h1>
      <Card title="Visitors — 30 days">
        <LazyTrafficChart data={overview.series} />
      </Card>
    </div>
  );
}
