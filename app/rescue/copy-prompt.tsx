'use client'

import { useState } from 'react'

export function CopyPrompt({ prompt, label, copy, copied }: { prompt: string; label: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false)

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt)
    } catch {
      // Older browsers or blocked clipboard: select the text so the person can copy it by hand.
      const el = document.getElementById('rs-prompt-text')
      if (el) {
        const range = document.createRange()
        range.selectNodeContents(el)
        const sel = window.getSelection()
        sel?.removeAllRanges()
        sel?.addRange(range)
      }
      return
    }
    setDone(true)
    setTimeout(() => setDone(false), 2200)
  }

  return (
    <div className="rs-prompt">
      <div className="rs-prompt-bar">
        <span>{label}</span>
        <button type="button" onClick={onCopy} aria-live="polite">{done ? copied : copy}</button>
      </div>
      <p id="rs-prompt-text">{prompt}</p>
    </div>
  )
}
