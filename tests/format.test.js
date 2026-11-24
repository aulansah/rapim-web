import { describe, it, expect } from 'vitest'
import { deepLinkToRoute, fmtDistance } from '../src/components/format'

describe('format helpers', () => {
  it('maps app deep links to web routes', () => {
    expect(deepLinkToRoute('rapim://app/rundown')).toBe('/rundown')
    expect(deepLinkToRoute('rapim://app/feedback')).toBe('/feedback')
    expect(deepLinkToRoute('rapim://app/attendance')).toBe('/attendance')
    expect(deepLinkToRoute('rapim://app/unknown')).toBe('/')
    expect(deepLinkToRoute('https://evil.example')).toBeNull()
    expect(deepLinkToRoute('')).toBeNull()
  })
  it('formats distances', () => {
    expect(fmtDistance(12.4)).toBe('12 m')
    expect(fmtDistance(1530)).toBe('1.5 km')
    expect(fmtDistance(null)).toBe('-')
  })
})
