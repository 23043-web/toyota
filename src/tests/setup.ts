import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

if (typeof window === "undefined") {
  afterEach(cleanup);
} else {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  class IntersectionObserverMock implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = "0px";
    readonly thresholds = [0];
    disconnect = vi.fn();
    observe = vi.fn();
    unobserve = vi.fn();
    takeRecords = vi.fn(() => []);
  }

  Object.defineProperty(globalThis, "IntersectionObserver", { writable: true, value: IntersectionObserverMock });

  class ResizeObserverMock implements ResizeObserver {
    disconnect = vi.fn();
    observe = vi.fn();
    unobserve = vi.fn();
  }

  Object.defineProperty(globalThis, "ResizeObserver", { writable: true, value: ResizeObserverMock });
  Object.defineProperty(window, "scrollTo", { writable: true, value: vi.fn() });
  Object.defineProperty(Element.prototype, "scrollIntoView", { writable: true, value: vi.fn() });
  Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
    configurable: true,
    writable: true,
    value: vi.fn(() => null),
  });

  afterEach(async () => {
    cleanup();
    window.localStorage.clear();
    const { setForcedReducedMotion } = await import("../lib/motion");
    setForcedReducedMotion(null);
  });
}
