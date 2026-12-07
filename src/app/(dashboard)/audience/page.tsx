import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { analyticsService } from "@/services/analytics.service";

export const metadata: Metadata = { title: "Audience" };
export const dynamic = "force-dynamic";

export default async function AudiencePage() {
  const overview = await analyticsService.getOverview("7d");

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Audience</h1>
      <Card title="Top metrics">
        <ul className="space-y-2 text-sm">
          {overview.kpis.map((kpi) => (
            <li key={kpi.id} className="flex justify-between">
              <span className="text-slate-500">{kpi.label}</span>
              <span className="font-medium">{kpi.value.toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
