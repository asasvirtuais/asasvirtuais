'use client'

import { useState } from 'react'

type Item = { slug: string, title: string, description: string }

export function SideNav({ sections, current }: { sections: { name: string, docs: Item[] }[], current?: string }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const match = (d: Item) => !q || `${d.title} ${d.description}`.toLowerCase().includes(q)
  const shown = sections.map(s => ({ ...s, docs: s.docs.filter(match) })).filter(s => s.docs.length)
  return (
    <nav className="dx-nav">
      <input
        type="search" className="dx-filter" placeholder="Filter the docs" aria-label="Filter the docs"
        value={query} onChange={e => setQuery(e.target.value)}
      />
      {shown.map(s => (
        <div key={s.name}>
          <h5>{s.name}</h5>
          {s.docs.map(d => (
            <a key={d.slug} href={`/docs/${d.slug}`} aria-current={current === d.slug ? 'page' : undefined}>{d.title}</a>
          ))}
        </div>
      ))}
      {!shown.length && <p className="dx-none">No page matches “{query}”. Try the <a href="/llms-full.txt">full text</a>.</p>}
    </nav>
  )
}
