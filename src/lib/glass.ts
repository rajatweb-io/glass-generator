/** Everything the generator can tune. Units are noted per field. */
export type GlassSettings = {
  /** Backdrop blur, px. */
  blur: number
  /** Backdrop saturation, %. 100 = unchanged. */
  saturation: number
  /** Tint colour, #rrggbb. */
  tint: string
  /** Tint opacity, 0–1. */
  opacity: number
  /** Border width, px. */
  borderWidth: number
  /** Border opacity (white), 0–1. */
  borderOpacity: number
  /** Corner radius, px. */
  radius: number
  /** Drop-shadow strength, 0–1. */
  shadow: number
  glow: boolean
  /** Glow colour, #rrggbb. */
  glowColor: string
  /** Glow spread, px. */
  glowSpread: number
  /** Glow opacity, 0–1. */
  glowIntensity: number
  /** Gently pulses the glow. */
  glowAnimated: boolean
}

export type NumericKey = {
  [K in keyof GlassSettings]: GlassSettings[K] extends number ? K : never
}[keyof GlassSettings]

/** Slider ranges, also used to clamp values read from a URL. */
export const RANGES: Record<NumericKey, { min: number; max: number; step: number; unit: string }> =
  {
    blur: { min: 0, max: 40, step: 1, unit: 'px' },
    saturation: { min: 100, max: 220, step: 5, unit: '%' },
    opacity: { min: 0, max: 0.8, step: 0.01, unit: '' },
    borderWidth: { min: 0, max: 4, step: 1, unit: 'px' },
    borderOpacity: { min: 0, max: 1, step: 0.01, unit: '' },
    radius: { min: 0, max: 48, step: 1, unit: 'px' },
    shadow: { min: 0, max: 1, step: 0.01, unit: '' },
    glowSpread: { min: 4, max: 120, step: 1, unit: 'px' },
    glowIntensity: { min: 0, max: 1, step: 0.01, unit: '' },
  }

export const DEFAULTS: GlassSettings = {
  blur: 16,
  saturation: 180,
  tint: '#ffffff',
  opacity: 0.18,
  borderWidth: 1,
  borderOpacity: 0.35,
  radius: 20,
  shadow: 0.35,
  glow: false,
  glowColor: '#7c3aed',
  glowSpread: 48,
  glowIntensity: 0.55,
  glowAnimated: false,
}

export const PRESETS: { name: string; settings: GlassSettings }[] = [
  { name: 'Frosted', settings: DEFAULTS },
  {
    name: 'Clear',
    settings: {
      ...DEFAULTS,
      blur: 6,
      saturation: 120,
      opacity: 0.06,
      borderOpacity: 0.5,
      shadow: 0.15,
    },
  },
  {
    name: 'Smoke',
    settings: {
      ...DEFAULTS,
      tint: '#0f172a',
      opacity: 0.45,
      blur: 24,
      saturation: 140,
      borderOpacity: 0.12,
      shadow: 0.6,
    },
  },
  {
    name: 'Neon',
    settings: {
      ...DEFAULTS,
      tint: '#0b1020',
      opacity: 0.35,
      blur: 20,
      borderOpacity: 0.25,
      glow: true,
      glowColor: '#22d3ee',
      glowSpread: 56,
      glowIntensity: 0.7,
      glowAnimated: true,
    },
  },
  {
    name: 'Aurora',
    settings: {
      ...DEFAULTS,
      tint: '#f0abfc',
      opacity: 0.16,
      blur: 28,
      saturation: 200,
      radius: 32,
      glow: true,
      glowColor: '#a855f7',
      glowSpread: 80,
      glowIntensity: 0.45,
    },
  },
]

const HEX = /^#[0-9a-f]{6}$/i

export function hexToRgb(hex: string): [number, number, number] {
  const value = HEX.test(hex) ? hex : '#000000'
  return [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16)) as [number, number, number]
}

/** Rounds to at most 2 decimals and drops trailing zeros. */
const n = (value: number) => String(Math.round(value * 100) / 100)

export const rgba = (hex: string, alpha: number) => `rgba(${hexToRgb(hex).join(', ')}, ${n(alpha)})`

/** The CSS declarations both outputs are built from. */
function parts(s: GlassSettings) {
  const shadowLayer = s.shadow > 0 ? `0 8px 32px rgba(0, 0, 0, ${n(s.shadow * 0.5)})` : undefined
  const glowLayer = s.glow
    ? `0 0 ${s.glowSpread}px ${rgba(s.glowColor, s.glowIntensity)}`
    : undefined
  const glowDim = s.glow
    ? `0 0 ${Math.round(s.glowSpread * 0.6)}px ${rgba(s.glowColor, s.glowIntensity * 0.5)}`
    : undefined

  return {
    background: rgba(s.tint, s.opacity),
    filter: `blur(${s.blur}px) saturate(${s.saturation}%)`,
    border:
      s.borderWidth > 0 ? `${s.borderWidth}px solid ${rgba('#ffffff', s.borderOpacity)}` : 'none',
    radius: `${s.radius}px`,
    boxShadow: [shadowLayer, glowLayer].filter(Boolean).join(', ') || 'none',
    boxShadowDim: [shadowLayer, glowDim].filter(Boolean).join(', ') || 'none',
  }
}

/** Plain CSS for a class. The preview renders exactly this, so what you see is what you copy. */
export function toCss(s: GlassSettings, selector = '.glass'): string {
  const p = parts(s)
  const animated = s.glow && s.glowAnimated
  const name = 'glass-glow'

  const rule = [
    `${selector} {`,
    `  background: ${p.background};`,
    `  -webkit-backdrop-filter: ${p.filter};`,
    `  backdrop-filter: ${p.filter};`,
    `  border: ${p.border};`,
    `  border-radius: ${p.radius};`,
    `  box-shadow: ${p.boxShadow};`,
    ...(animated ? [`  animation: ${name} 3s ease-in-out infinite;`] : []),
    `}`,
  ]

  if (!animated) return rule.join('\n')

  return [
    ...rule,
    '',
    `@keyframes ${name} {`,
    `  0%, 100% { box-shadow: ${p.boxShadow}; }`,
    `  50% { box-shadow: ${p.boxShadowDim}; }`,
    `}`,
    '',
    `@media (prefers-reduced-motion: reduce) {`,
    `  ${selector} { animation: none; }`,
    `}`,
  ].join('\n')
}

/** Tailwind arbitrary values use underscores for spaces. */
const tw = (value: string) => value.replace(/,\s+/g, ',').replace(/\s+/g, '_')

/** Tailwind v3/v4 utility classes. The pulse animation is CSS-only, so it's left out here. */
export function toTailwind(s: GlassSettings): string {
  const p = parts(s)
  return [
    `bg-[${tw(p.background)}]`,
    `backdrop-blur-[${s.blur}px]`,
    `backdrop-saturate-[${n(s.saturation / 100)}]`,
    ...(s.borderWidth > 0
      ? [`border-[${s.borderWidth}px]`, `border-[${tw(rgba('#ffffff', s.borderOpacity))}]`]
      : []),
    `rounded-[${s.radius}px]`,
    ...(p.boxShadow !== 'none' ? [`shadow-[${tw(p.boxShadow)}]`] : []),
  ].join(' ')
}

// URL state: short keys keep shared links readable.
const KEYS: Record<keyof GlassSettings, string> = {
  blur: 'b',
  saturation: 's',
  tint: 't',
  opacity: 'o',
  borderWidth: 'bw',
  borderOpacity: 'bo',
  radius: 'r',
  shadow: 'sh',
  glow: 'g',
  glowColor: 'gc',
  glowSpread: 'gs',
  glowIntensity: 'gi',
  glowAnimated: 'ga',
}

export function encode(s: GlassSettings): string {
  const params = new URLSearchParams()
  for (const key of Object.keys(KEYS) as (keyof GlassSettings)[]) {
    const value = s[key]
    if (value === DEFAULTS[key]) continue
    if (typeof value === 'boolean') params.set(KEYS[key], value ? '1' : '0')
    else if (typeof value === 'string') params.set(KEYS[key], value.replace('#', ''))
    else params.set(KEYS[key], n(value))
  }
  return params.toString()
}

/** Reads settings from a query string. Anything missing or invalid falls back to the default. */
export function decode(query: string): GlassSettings {
  const params = new URLSearchParams(query)
  const out: GlassSettings = { ...DEFAULTS }

  for (const key of Object.keys(KEYS) as (keyof GlassSettings)[]) {
    const raw = params.get(KEYS[key])
    if (raw === null) continue
    const fallback = DEFAULTS[key]

    if (typeof fallback === 'boolean') {
      ;(out[key] as boolean) = raw === '1'
    } else if (typeof fallback === 'string') {
      const hex = `#${raw}`
      if (HEX.test(hex)) (out[key] as string) = hex.toLowerCase()
    } else {
      const value = Number(raw)
      const range = RANGES[key as NumericKey]
      if (Number.isFinite(value)) {
        ;(out[key] as number) = Math.min(range.max, Math.max(range.min, value))
      }
    }
  }
  return out
}
