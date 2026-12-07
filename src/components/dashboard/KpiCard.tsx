import { Card } from "@/components/ui/Card";
import { formatNumber, formatPercent } from "@/lib/utils";
import type { Kpi } from "@/types/analytics";

export function KpiCard({ kpi }: { kpi: Kpi }) {
  const positive = kpi.deltaPercent >= 0;
  return (
    <Card>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {kpi.label}
      </p>
      <p className="mt-1 text-2xl font-bold text-slate-900">
        {formatNumber(kpi.value)}
      </p>
      <p
        className={`mt-1 text-xs font-medium ${positive ? "text-emerald-600" : "text-rose-600"}`}
      >
        {formatPercent(kpi.deltaPercent)}{" "}
        <span className="font-normal text-slate-400">vs previous period</span>
      </p>
    </Card>
  );
}
