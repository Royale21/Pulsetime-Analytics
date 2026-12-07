import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants";

// `/` is also handled by the redirect in next.config.ts; this keeps
// the App Router route explicit and type-safe.
export default function RootPage() {
  redirect(ROUTES.dashboard);
}
