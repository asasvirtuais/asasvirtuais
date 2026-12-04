import { getDocs, SECTIONS } from '@/lib/docs'
import { SideNav } from './side-nav'

export function Sidebar({ current }: { current?: string }) {
  const docs = getDocs().map(({ slug, title, section, description }) => ({ slug, title, section, description }))
  const sections = SECTIONS.map(name => ({ name, docs: docs.filter(d => d.section === name) }))
  const here = docs.find(d => d.slug === current)
  return (
    <>
      <details className="dx-menu">
        <summary><span>Docs menu</span>{here && <em>{here.title}</em>}</summary>
        <SideNav sections={sections} current={current} />
      </details>
      <aside className="dx-side" aria-label="Documentation">
        <SideNav sections={sections} current={current} />
      </aside>
    </>
  )
}
