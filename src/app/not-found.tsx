import Link from "next/link";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="text-2xl font-bold text-slate-900">404</h1>
      <p className="text-sm text-slate-500">This page could not be found.</p>
      <Link href={ROUTES.dashboard} className="text-sm font-medium underline">
        Back to dashboard
      </Link>
    </div>
  );
}
