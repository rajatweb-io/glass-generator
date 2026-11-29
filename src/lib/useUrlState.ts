import { useEffect, useState } from 'react'
import { decode, encode, type GlassSettings } from './glass'

export const BACKGROUNDS = ['aurora', 'mesh', 'blobs', 'grid'] as const
export type Background = (typeof BACKGROUNDS)[number]

function read(): { settings: GlassSettings; background: Background } {
  const params = new URLSearchParams(window.location.search)
  const bg = params.get('bg') as Background | null
  return {
    settings: decode(window.location.search),
    background: bg && BACKGROUNDS.includes(bg) ? bg : 'aurora',
  }
}

/** Settings live in the query string, so any state can be shared as a link. */
export function useUrlState() {
  const [initial] = useState(read)
  const [settings, setSettings] = useState(initial.settings)
  const [background, setBackground] = useState<Background>(initial.background)

  useEffect(() => {
    const params = new URLSearchParams(encode(settings))
    if (background !== 'aurora') params.set('bg', background)
    const query = params.toString()
    const url = `${window.location.pathname}${query ? `?${query}` : ''}`
    window.history.replaceState(null, '', url)
  }, [settings, background])

  return { settings, setSettings, background, setBackground }
}
