import type { Metadata } from "next";
import { RealtimeFeed } from "@/components/dashboard/RealtimeFeed";
// RealtimeFeed is the client leaf that opens the socket (hooks/useRealtimeSocket).
// Lazy alternative: dynamic(() => import(...), { ssr: false }) — see LazyTrafficChart.

export const metadata: Metadata = { title: "Realtime" };

export default function RealtimePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Realtime</h1>
      <RealtimeFeed />
    </div>
  );
}
