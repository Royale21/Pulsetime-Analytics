import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { RangeSwitcher } from "./RangeSwitcher";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Settings</h1>
      <Card title="Dashboard range">
        <RangeSwitcher />
      </Card>
    </div>
  );
}
