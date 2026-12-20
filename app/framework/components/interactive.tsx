'use client'

import { useState } from 'react'

export function CopyButton({ value, label = 'Copy', className = 'fw-copy' }: { value: string, label?: string, className?: string }) {
  const [state, setState] = useState<'ready' | 'copied' | 'manual'>('ready')
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
      setTimeout(() => setState('ready'), 2500)
    } catch {
      setState('manual')
    }
  }
  return <>
    <button type="button" className={className} onClick={copy} aria-live="polite">
      {state === 'copied' ? 'Copied' : label}
    </button>
    {state === 'manual' && <textarea aria-label="Select and copy manually" autoFocus readOnly rows={5} value={value} onFocus={e => e.target.select()} />}
  </>
}

const STAGES = [
  {
    name: 'Data modeling',
    file: 'packages/{model}/schema.ts',
    text: 'Each feature’s tables become packages: a readable and a writable Zod schema per table. The agent starts here, every time.',
  },
  {
    name: 'Layout',
    file: 'app/{route}/page.tsx',
    text: 'Routes, layouts and page skeletons. Each page fetches its rows on the server and hands them to its table providers.',
  },
  {
    name: 'Pages and forms',
    file: 'packages/{model}/forms.tsx',
    text: 'CreateForm, UpdateForm, FilterForm and nested Forms. Server actions only for what doesn’t go through the interface.',
  },
  {
    name: 'Authorization',
    file: 'packages/{model}/middleware.ts',
    text: 'Once the features settle, each table gets its middleware: one secured door per domain, with the rules you write.',
  },
  {
    name: 'Workflows',
    file: 'nested <Form> or app/workflows/',
    text: 'Multi-step flows are nested forms. Long-running backend work uses the Vercel Workflow SDK.',
  },
]

export function Stages() {
  const [active, setActive] = useState(0)
  const stage = STAGES[active]
  return (
    <div className="fw-route">
      <ol role="tablist" aria-label="Build stages">
        {STAGES.map((s, i) => (
          <li key={s.name} className={i <= active ? 'past' : ''}>
            <button role="tab" aria-selected={active === i} onClick={() => setActive(i)}>
              <i aria-hidden>{i + 1}</i>
              <span>{s.name}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="fw-route-detail" role="tabpanel" key={active}>
        <code>{stage.file}</code>
        <p>{stage.text}</p>
      </div>
    </div>
  )
}
