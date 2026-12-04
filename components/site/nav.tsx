'use client'

import { usePathname } from 'next/navigation'

const links = [
  { href: '/framework', label: 'Framework' },
  { href: '/docs', label: 'Wiki & Docs' },
  { href: '/docs/comparison', label: 'Comparison' },
  { href: '/never-broke-architecture', label: 'Case Study' },
  { href: '/docs/hire', label: 'Consulting' },
]

// Highlights the most specific navigation item matching the active pathname.
export function SiteNav() {
  const path = usePathname() ?? ''
  const current = links
    .filter(l => path === l.href || path.startsWith(`${l.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href
  return (
    <nav className="sx-nav" aria-label="Main">
      {links.map(l => (
        <a key={l.href} href={l.href} aria-current={current === l.href ? 'page' : undefined}>{l.label}</a>
      ))}
    </nav>
  )
}
