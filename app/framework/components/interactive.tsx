'use client'

import { useEffect, useRef, useState } from 'react'

export function CopyButton({ value, label = 'Copy' }: { value: string, label?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button className="fw-copy" onClick={() => navigator.clipboard.writeText(value).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) })}>
      {copied ? 'Copied ✓' : label}
    </button>
  )
}

export function Compare({ before, after }: { before: string, after: string }) {
  const [tab, setTab] = useState<'before' | 'after'>('after')
  const lines = (s: string) => s.split('\n').filter(l => l.trim() && !l.trim().startsWith('//')).length
  return (
    <div className="fw-compare">
      <div className="fw-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'before'} onClick={() => setTab('before')}>Typical Next.js <small>{lines(before)} lines</small></button>
        <button role="tab" aria-selected={tab === 'after'} onClick={() => setTab('after')}>asasvirtuais <small>{lines(after)} lines</small></button>
      </div>
      <pre className="fw-code"><code>{tab === 'before' ? before : after}</code></pre>
    </div>
  )
}

const STAGES = [
  ['Data modeling', 'Each feature’s tables become packages: packages/{model}/schema.ts, a readable and a writable Zod schema.'],
  ['Layout', 'Routes, layouts and page skeletons. Each page fetches its rows on the server and provides them to its tables.'],
  ['Pages and forms', 'CreateForm, UpdateForm, FilterForm and nested Forms. Server actions only for what isn’t CRUD.'],
  ['Authorization', 'Once the features are settled, each table gets its middleware: one secured door per domain.'],
  ['Workflows', 'Multi-step flows are nested forms. Backend workflows use the Vercel Workflow SDK.'],
] as const

export function Stages() {
  const [active, setActive] = useState(0)
  return (
    <div className="fw-stages">
      <ol>
        {STAGES.map(([name], i) => (
          <li key={name}>
            <button aria-pressed={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
              <span>{i + 1}</span>{name}
            </button>
          </li>
        ))}
      </ol>
      <p key={active}>{STAGES[active][1]}</p>
    </div>
  )
}

export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setShown(0)
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (t: number) => {
        const k = Math.min(1, (t - start) / 1100)
        setShown(Math.round(value * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [value])
  return <span ref={ref}>{shown}</span>
}
