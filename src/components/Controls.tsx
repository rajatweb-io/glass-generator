import { useId } from 'react'
import { RANGES, type NumericKey } from '../lib/glass'

type SliderProps = {
  name: NumericKey
  label: string
  value: number
  onChange: (value: number) => void
  /** Show 0–1 values as a percentage. */
  percent?: boolean
}

export function Slider({ name, label, value, onChange, percent }: SliderProps) {
  const id = useId()
  const { min, max, step, unit } = RANGES[name]
  const shown = percent ? `${Math.round(value * 100)}%` : `${value}${unit}`

  return (
    <div className="field">
      <div className="field__row">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{shown}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

type ColorProps = { label: string; value: string; onChange: (value: string) => void }

export function ColorField({ label, value, onChange }: ColorProps) {
  const id = useId()
  return (
    <div className="field field--inline">
      <label htmlFor={id}>{label}</label>
      <span className="color">
        <input id={id} type="color" value={value} onChange={(e) => onChange(e.target.value)} />
        <code>{value}</code>
      </span>
    </div>
  )
}

type SwitchProps = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export function Switch({ label, checked, onChange, disabled }: SwitchProps) {
  const id = useId()
  return (
    <div className="field field--inline">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className="switch"
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
    </div>
  )
}
