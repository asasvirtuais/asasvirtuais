import { REPO, FAST_TRACK } from '@/lib/docs'

const links = [
  { href: '/framework', label: 'Framework' },
  { href: '/docs', label: 'Docs' },
  { href: '/never-broke-architecture', label: 'Case study' },
  { href: '/docs/hire', label: 'Hire us' },
]

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="sx-header">
      <a href="/" className="sx-mark"><span>&lt;/&gt;</span> asasvirtuais</a>
      <nav className="sx-nav" aria-label="Main">
        {links.map(l => (
          <a key={l.href} href={l.href} aria-current={current === l.href ? 'page' : undefined}>{l.label}</a>
        ))}
      </nav>
      <div className="sx-actions">
        <a href={REPO} className="sx-ghost" target="_blank" rel="noreferrer">★ Star on GitHub</a>
        <a href={FAST_TRACK} className="sx-solid" target="_blank" rel="noreferrer">Have it built →</a>
      </div>
    </header>
  )
}
