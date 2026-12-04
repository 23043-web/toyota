import { connection } from "next/server";
import { runHealthCheck } from "@/lib/health/check";
import { logEvent } from "@/lib/observability/log";

/** Self-diagnostic for monitors and deploy checks: 200 when healthy, 503 when degraded. */
export async function GET(): Promise<Response> {
  // Always evaluated at request time: a prerendered health status would be meaningless.
  await connection();

  const report = await runHealthCheck(
    {
      NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    },
    fetch,
  );

  if (report.status !== "ok") {
    const failed = report.checks.config === "fail" ? "config" : "auth";
    logEvent({ event: "health.degraded", level: "warn", code: failed });
  }

  return Response.json(report, {
    status: report.status === "ok" ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
