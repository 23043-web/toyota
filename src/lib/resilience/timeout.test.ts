import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TimeoutError, withTimeout } from "./timeout";

describe("withTimeout", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns the result of an operation that answers in time", async () => {
    await expect(withTimeout(Promise.resolve("ok"), 100, "auth")).resolves.toBe("ok");
  });

  it("propagates the operation's own failure unchanged", async () => {
    const failure = new Error("network down");
    await expect(withTimeout(Promise.reject(failure), 100, "auth")).rejects.toBe(failure);
  });

  it("rejects with a TimeoutError when the operation hangs", async () => {
    const pending = withTimeout(new Promise(() => {}), 100, "auth.getClaims");
    const assertion = expect(pending).rejects.toMatchObject({
      name: "TimeoutError",
      label: "auth.getClaims",
      timeoutMs: 100,
      message: "auth.getClaims did not answer within 100 ms",
    });
    await vi.advanceTimersByTimeAsync(100);
    await assertion;
  });

  it("does not time out one millisecond before the deadline", async () => {
    let settled = false;
    withTimeout(new Promise(() => {}), 100, "auth").catch(() => {
      settled = true;
    });
    await vi.advanceTimersByTimeAsync(99);
    expect(settled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(settled).toBe(true);
  });

  it("clears its timer once the operation has answered", async () => {
    await withTimeout(Promise.resolve(1), 100, "auth");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("is an Error subclass that callers can recognise", () => {
    const error = new TimeoutError("auth", 5);
    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(TimeoutError);
  });
});
