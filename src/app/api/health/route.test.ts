// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { HealthReport } from "@/lib/health/check";

const runHealthCheck = vi.fn<() => Promise<HealthReport>>();
const logEvent = vi.fn();

vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));
vi.mock("@/lib/health/check", () => ({ runHealthCheck }));
vi.mock("@/lib/observability/log", () => ({ logEvent }));

const { GET } = await import("./route");

describe("GET /api/health", () => {
  beforeEach(() => {
    runHealthCheck.mockReset();
    logEvent.mockReset();
  });

  it("answers 200 with the report and is never cached", async () => {
    runHealthCheck.mockResolvedValue({ status: "ok", checks: { config: "ok", auth: "ok" } });

    const response = await GET();

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    await expect(response.json()).resolves.toEqual({ status: "ok", checks: { config: "ok", auth: "ok" } });
    expect(logEvent).not.toHaveBeenCalled();
  });

  it.each([
    [{ config: "fail", auth: "skipped" }, "config"],
    [{ config: "ok", auth: "fail" }, "auth"],
  ] as const)("answers 503 and logs the failing check %o", async (checks, code) => {
    runHealthCheck.mockResolvedValue({ status: "degraded", checks });

    const response = await GET();

    expect(response.status).toBe(503);
    expect(logEvent).toHaveBeenCalledWith({ event: "health.degraded", level: "warn", code });
  });
});
