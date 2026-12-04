/**
 * Deterministic pseudo-random generator (mulberry32) for purely visual effects
 * such as dust particles. It is NOT suitable for anything security-related.
 *
 * Why not Math.random(): a seeded generator makes particle layouts reproducible
 * and testable, and keeps security-sensitive PRNG calls out of the codebase
 * (SonarCloud rule S2245, which would open Security Hotspots on the gate).
 */
export type RandomSource = () => number;

export function createRandom(seed: number): RandomSource {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
