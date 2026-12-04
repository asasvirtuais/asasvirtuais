'use client'

import { usePathname } from 'next/navigation'

const links = [
  { href: '/framework', label: 'Framework' },
  { href: '/docs', label: 'Docs' },
  { href: '/docs/comparison', label: 'Comparison' },
  { href: '/never-broke-architecture', label: 'Case study' },
  { href: '/docs/hire', label: 'Consulting' },
]

// The most specific link that matches the current path is the current page.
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
