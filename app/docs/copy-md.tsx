'use client'

import { useState } from 'react'

export function CopySnippet({ value, label, doneLabel = 'Copied' }: { value: string, label: string, doneLabel?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="dx-copy-btn"
      onClick={() => {
        navigator.clipboard.writeText(value).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        })
      }}
    >
      {copied ? doneLabel : label}
    </button>
  )
}
