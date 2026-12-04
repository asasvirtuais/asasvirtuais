'use client'

import { useRef, useState, type ReactNode } from 'react'

// A Markdown code block with its language and a copy button.
export function CodeBlock({ lang, label, children }: { lang?: string, label?: string, children: ReactNode }) {
  const ref = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard.writeText(ref.current?.innerText ?? '').then(() => {
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  })
  return (
    <div className={`sx-code${label === 'asasvirtuais' ? ' ours' : ''}`}>
      <div className="sx-code-bar">
        {label
          ? <span className="sx-code-label"><b>{label}</b><em>{lang}</em></span>
          : <span>{lang ?? 'text'}</span>}
        <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <pre ref={ref}>{children}</pre>
    </div>
  )
}
