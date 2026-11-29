import { useEffect, useState } from 'react'

type Tab = { id: string; label: string; code: string }

export function CodePanel({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0]?.id ?? '')
  const [status, setStatus] = useState('')
  const current = tabs.find((t) => t.id === active) ?? tabs[0]

  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), 2000)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    if (!current) return
    try {
      await navigator.clipboard.writeText(current.code)
      setStatus(`${current.label} copied`)
    } catch {
      setStatus('Copy failed — select the code and copy it manually')
    }
  }

  return (
    <section className="code" aria-label="Generated code">
      <div className="code__bar">
        <div role="tablist" aria-label="Output format" className="code__tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={tab.id === current?.id}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button type="button" className="button" onClick={copy}>
          Copy
        </button>
      </div>
      <pre role="tabpanel" tabIndex={0}>
        <code>{current?.code}</code>
      </pre>
      <p className="code__status" role="status" aria-live="polite">
        {status}
      </p>
    </section>
  )
}
