import { DEFAULTS, PRESETS, decode, encode, hexToRgb, toCss, toTailwind } from './glass'

describe('hexToRgb', () => {
  it('parses six-digit hex', () => {
    expect(hexToRgb('#7c3aed')).toEqual([124, 58, 237])
  })

  it('falls back to black for invalid input', () => {
    expect(hexToRgb('red')).toEqual([0, 0, 0])
  })
})

describe('toCss', () => {
  it('outputs the default frosted glass', () => {
    expect(toCss(DEFAULTS)).toBe(
      [
        '.glass {',
        '  background: rgba(255, 255, 255, 0.18);',
        '  -webkit-backdrop-filter: blur(16px) saturate(180%);',
        '  backdrop-filter: blur(16px) saturate(180%);',
        '  border: 1px solid rgba(255, 255, 255, 0.35);',
        '  border-radius: 20px;',
        '  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);',
        '}',
      ].join('\n'),
    )
  })

  it('adds the glow layer and a reduced-motion-safe animation', () => {
    const css = toCss({ ...DEFAULTS, glow: true, glowAnimated: true })
    expect(css).toContain('0 0 48px rgba(124, 58, 237, 0.55)')
    expect(css).toContain('animation: glass-glow 3s ease-in-out infinite;')
    expect(css).toContain('@keyframes glass-glow')
    expect(css).toContain('@media (prefers-reduced-motion: reduce)')
  })

  it('drops the border and shadow when they are zero', () => {
    const css = toCss({ ...DEFAULTS, borderWidth: 0, shadow: 0 })
    expect(css).toContain('border: none;')
    expect(css).toContain('box-shadow: none;')
  })

  it('uses the given selector', () => {
    expect(toCss(DEFAULTS, '.card')).toMatch(/^\.card \{/)
  })
})

describe('toTailwind', () => {
  it('outputs arbitrary-value utilities without spaces inside brackets', () => {
    const classes = toTailwind({ ...DEFAULTS, glow: true })
    expect(classes).toContain('bg-[rgba(255,255,255,0.18)]')
    expect(classes).toContain('backdrop-blur-[16px]')
    expect(classes).toContain('backdrop-saturate-[1.8]')
    expect(classes).toContain('rounded-[20px]')
    expect(classes).toContain('shadow-[0_8px_32px_rgba(0,0,0,0.18),0_0_48px_rgba(124,58,237,0.55)]')
    for (const cls of classes.split(' ')) expect(cls).not.toMatch(/\s/)
  })
})

describe('URL state', () => {
  it('encodes defaults as an empty query', () => {
    expect(encode(DEFAULTS)).toBe('')
  })

  it('round-trips every preset', () => {
    for (const { settings } of PRESETS) {
      expect(decode(encode(settings))).toEqual(settings)
    }
  })

  it('clamps out-of-range numbers and ignores invalid values', () => {
    const s = decode('b=999&o=-1&t=nothex&gc=FF00AA&g=1')
    expect(s.blur).toBe(40)
    expect(s.opacity).toBe(0)
    expect(s.tint).toBe(DEFAULTS.tint)
    expect(s.glowColor).toBe('#ff00aa')
    expect(s.glow).toBe(true)
  })
})
