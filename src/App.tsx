import { useMemo } from 'react'
import { BuiltByBadge } from './components/BuiltByBadge'
import { CodePanel } from './components/CodePanel'
import { ColorField, Slider, Switch } from './components/Controls'
import { SiteHeader } from './components/SiteHeader'
import { PRESETS, toCss, toTailwind, type GlassSettings } from './lib/glass'
import { useTheme } from './lib/useTheme'
import { BACKGROUNDS, useUrlState } from './lib/useUrlState'
import { project } from './project.config'

const BG_LABELS = { aurora: 'Aurora', mesh: 'Mesh', blobs: 'Shapes', grid: 'Grid & text' }

export default function App() {
  const { settings: s, setSettings, background, setBackground } = useUrlState()
  const { theme, toggle } = useTheme()

  const set =
    <K extends keyof GlassSettings>(key: K) =>
    (value: GlassSettings[K]) =>
      setSettings((prev) => ({ ...prev, [key]: value }))

  const css = useMemo(() => toCss(s), [s])
  const tailwind = useMemo(() => toTailwind(s), [s])
  const previewCss = useMemo(() => toCss(s, '.preview__card'), [s])
  const activePreset = PRESETS.find((p) => JSON.stringify(p.settings) === JSON.stringify(s))?.name

  return (
    <div className="shell">
      <SiteHeader>
        <button
          type="button"
          className="icon-button"
          onClick={toggle}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </SiteHeader>

      <main className="main" id="main">
        <div className="intro">
          <h1>{project.name}</h1>
          <p className="lead">{project.tagline}</p>
        </div>

        <div className="workspace">
          <aside className="panel controls" aria-label="Settings">
            <fieldset>
              <legend>Presets</legend>
              <div className="chips">
                {PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    className="chip"
                    aria-pressed={activePreset === p.name}
                    onClick={() => setSettings(p.settings)}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>Glass</legend>
              <Slider name="blur" label="Blur" value={s.blur} onChange={set('blur')} />
              <Slider
                name="saturation"
                label="Saturation"
                value={s.saturation}
                onChange={set('saturation')}
              />
              <ColorField label="Tint" value={s.tint} onChange={set('tint')} />
              <Slider
                name="opacity"
                label="Tint opacity"
                value={s.opacity}
                onChange={set('opacity')}
                percent
              />
            </fieldset>

            <fieldset>
              <legend>Edge</legend>
              <Slider
                name="borderWidth"
                label="Border width"
                value={s.borderWidth}
                onChange={set('borderWidth')}
              />
              <Slider
                name="borderOpacity"
                label="Border opacity"
                value={s.borderOpacity}
                onChange={set('borderOpacity')}
                percent
              />
              <Slider name="radius" label="Radius" value={s.radius} onChange={set('radius')} />
              <Slider
                name="shadow"
                label="Shadow"
                value={s.shadow}
                onChange={set('shadow')}
                percent
              />
            </fieldset>

            <fieldset>
              <legend>Glow</legend>
              <Switch label="Glow" checked={s.glow} onChange={set('glow')} />
              <div className="group" data-disabled={!s.glow}>
                <ColorField label="Colour" value={s.glowColor} onChange={set('glowColor')} />
                <Slider
                  name="glowSpread"
                  label="Spread"
                  value={s.glowSpread}
                  onChange={set('glowSpread')}
                />
                <Slider
                  name="glowIntensity"
                  label="Intensity"
                  value={s.glowIntensity}
                  onChange={set('glowIntensity')}
                  percent
                />
                <Switch
                  label="Pulse"
                  checked={s.glowAnimated}
                  onChange={set('glowAnimated')}
                  disabled={!s.glow}
                />
              </div>
            </fieldset>
          </aside>

          <div className="stage">
            <section className={`preview preview--${background}`} aria-label="Preview">
              <style>{previewCss}</style>
              <div className="preview__bg" aria-hidden="true">
                {background === 'blobs' && (
                  <>
                    <span className="blob blob--1" />
                    <span className="blob blob--2" />
                    <span className="blob blob--3" />
                  </>
                )}
                {background === 'grid' && (
                  <p className="preview__text">
                    backdrop-filter blurs whatever sits behind the element. backdrop-filter blurs
                    whatever sits behind the element. backdrop-filter blurs whatever sits behind the
                    element.
                  </p>
                )}
              </div>
              <div className="preview__card">
                <p className="preview__eyebrow">Glass card</p>
                <p className="preview__title">Frosted, not flat</p>
                <p className="preview__body">
                  Blur and saturate the backdrop, tint it lightly, and give it an edge.
                </p>
                <span className="preview__cta">Get started</span>
              </div>
            </section>

            <div className="bg-picker" role="radiogroup" aria-label="Preview background">
              {BACKGROUNDS.map((bg) => (
                <button
                  key={bg}
                  type="button"
                  role="radio"
                  aria-checked={background === bg}
                  className={`swatch swatch--${bg}`}
                  onClick={() => setBackground(bg)}
                >
                  {BG_LABELS[bg]}
                </button>
              ))}
            </div>

            <CodePanel
              tabs={[
                { id: 'css', label: 'CSS', code: css },
                { id: 'tailwind', label: 'Tailwind', code: tailwind },
              ]}
            />
            {s.glow && s.glowAnimated && (
              <p className="note">
                The pulse is a CSS animation, so the Tailwind output leaves it out.
              </p>
            )}
          </div>
        </div>
      </main>

      <BuiltByBadge />
    </div>
  )
}
