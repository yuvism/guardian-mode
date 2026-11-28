import { describe, expect, it } from 'vitest'
import { assess } from './engine'
import { CASES } from './cases'

describe('risk engine v3', () => {
  for (const c of CASES) {
    it(`#${c.n} ${c.label} → ${c.expect}`, () => {
      const v = assess(c.input)
      expect(v.level).toBe(c.expect)
      if (c.fired !== undefined) expect(v.fired).toBe(c.fired)
    })
  }
})
