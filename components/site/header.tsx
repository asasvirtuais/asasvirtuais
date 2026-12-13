import { REPO } from '@/lib/docs'
import { SiteNav } from './nav'

export function SiteHeader(_: { current?: string }) {
  return (
    <header className="sx-header">
      <a href="#main" className="sx-skip">Skip to content</a>
      <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
      <SiteNav />
      <div className="sx-actions">
        <a href={REPO} className="sx-ghost" target="_blank" rel="noreferrer">Star on GitHub</a>
        <a href="/docs/getting-started" className="sx-solid">Get started</a>
      </div>
    </header>
  )
}
