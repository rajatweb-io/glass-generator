import { initAnalytics } from './analytics'

describe('initAnalytics', () => {
  afterEach(() => document.head.querySelectorAll('script').forEach((s) => s.remove()))

  it('does nothing without a token', () => {
    expect(initAnalytics('')).toBe(false)
    expect(document.querySelector('script[data-cf-beacon]')).toBeNull()
  })
})
