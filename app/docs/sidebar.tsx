import { getDocs, SECTIONS, FAST_TRACK } from '@/lib/docs'
import { SideNav } from './side-nav'

export function Sidebar({ current }: { current?: string }) {
  const docs = getDocs().map(({ slug, title, section, description }) => ({ slug, title, section, description }))
  const sections = SECTIONS.map(name => ({ name, docs: docs.filter(d => d.section === name) }))
  const here = docs.find(d => d.slug === current)
  const cta = (
    <div className="dx-cta">
      <strong>Rather have it built?</strong>
      Fast Track BTA builds asasvirtuais apps in 1 to 5 business days. <a href={FAST_TRACK}>Send a brief</a>
    </div>
  )
  return (
    <>
      <details className="dx-menu">
        <summary><span>Docs menu</span>{here && <em>{here.title}</em>}</summary>
        <SideNav sections={sections} current={current} />
      </details>
      <aside className="dx-side" aria-label="Documentation">
        <SideNav sections={sections} current={current} />
        {cta}
      </aside>
    </>
  )
}
