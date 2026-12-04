import { describe, expect, it } from 'vitest'
import { createRandom } from './random'

describe('createRandom', () => {
  it('returns values in [0, 1)', () => {
    const random = createRandom(2046)
    for (let i = 0; i < 1000; i++) {
      const value = random()
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThan(1)
    }
  })

  it('is reproducible for the same seed', () => {
    const a = createRandom(42)
    const b = createRandom(42)
    const first = Array.from({ length: 5 }, () => a())
    const second = Array.from({ length: 5 }, () => b())
    expect(first).toEqual(second)
  })

  it('produces different sequences for different seeds', () => {
    const a = createRandom(1)
    const b = createRandom(2)
    expect(a()).not.toBe(b())
  })

  it('spreads values across the range', () => {
    const random = createRandom(7)
    const values = Array.from({ length: 500 }, () => random())
    expect(values.filter((value) => value < 0.5).length).toBeGreaterThan(200)
    expect(values.filter((value) => value >= 0.5).length).toBeGreaterThan(200)
  })
})
