'use client'

import { useEffect, useState } from 'react'

// "On this page", with the section in view marked.
export function Toc({ items }: { items: { id: string, text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id)
  useEffect(() => {
    const els = items.map(i => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) setActive(visible[0].target.id)
    }, { rootMargin: '-80px 0px -65% 0px' })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [items])
  if (items.length < 2) return null
  return (
    <nav className="dx-toc" aria-label="On this page">
      <h5>On this page</h5>
      {items.map(i => (
        <a key={i.id} href={`#${i.id}`} aria-current={active === i.id ? 'true' : undefined}>{i.text}</a>
      ))}
    </nav>
  )
}
