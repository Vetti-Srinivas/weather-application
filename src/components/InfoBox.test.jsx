import { describe, expect, it } from 'vitest'
import { convertTemp, formatTemp } from './InfoBox.jsx'

describe('convertTemp', () => {
  it('keeps Celsius values as they are', () => {
    expect(convertTemp(0, 'metric')).toBe(0)
    expect(convertTemp(25, 'metric')).toBe(25)
    expect(convertTemp(-10, 'metric')).toBe(-10)
  })

  it('converts Celsius to Fahrenheit', () => {
    expect(convertTemp(0, 'imperial')).toBe(32)
    expect(convertTemp(100, 'imperial')).toBe(212)
    expect(convertTemp(-40, 'imperial')).toBe(-40)
    expect(convertTemp(37, 'imperial')).toBeCloseTo(98.6)
  })
})

describe('formatTemp', () => {
  it('rounds Celsius to the nearest degree', () => {
    expect(formatTemp(9.4, 'metric')).toBe(9)
    expect(formatTemp(9.6, 'metric')).toBe(10)
  })

  it('rounds Fahrenheit to the nearest degree', () => {
    expect(formatTemp(0, 'imperial')).toBe(32)
    expect(formatTemp(100, 'imperial')).toBe(212)
    expect(formatTemp(9.4, 'imperial')).toBe(49)
  })
})
