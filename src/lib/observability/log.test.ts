import { describe, expect, it, vi } from "vitest";
import { TimeoutError } from "@/lib/resilience/timeout";
import { errorCode, logEvent } from "./log";

function fakeSink() {
  return { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
}

describe("logEvent", () => {
  it("writes one JSON line at info level by default", () => {
    const sink = fakeSink();
    logEvent({ event: "health.checked" }, sink);
    expect(sink.info).toHaveBeenCalledWith(
      '{"level":"info","event":"health.checked"}',
    );
  });

  it.each(["warn", "error"] as const)("routes %s entries to the matching console method", (level) => {
    const sink = fakeSink();
    logEvent({ event: "auth.session_check_failed", level, code: "TimeoutError" }, sink);
    expect(JSON.parse(sink[level].mock.calls[0][0])).toEqual({
      level,
      event: "auth.session_check_failed",
      code: "TimeoutError",
    });
  });

  it("adds no timestamp of its own: the platform stamps lines, and a clock read would abort a prerender", () => {
    const sink = fakeSink();
    logEvent({ event: "x" }, sink);
    expect(JSON.parse(sink.info.mock.calls[0][0])).not.toHaveProperty("ts");
  });

  it("uses the global console when no sink is given", () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    logEvent({ event: "x" });
    expect(info).toHaveBeenCalledOnce();
    info.mockRestore();
  });
});

describe("errorCode", () => {
  it("keeps only the error name, never the message", () => {
    expect(errorCode(new TimeoutError("auth", 5))).toBe("TimeoutError");
    expect(errorCode(new TypeError("ana@usine.fr is invalid"))).toBe("TypeError");
  });

  it("describes non-Error values by their type", () => {
    expect(errorCode("boom")).toBe("string");
    expect(errorCode(undefined)).toBe("undefined");
  });

  it("falls back to the type for an Error without a name", () => {
    const nameless = Object.assign(new Error("x"), { name: "" });
    expect(errorCode(nameless)).toBe("object");
  });
});
