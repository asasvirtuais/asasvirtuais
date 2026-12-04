import { getDocs, SECTIONS, FAST_TRACK } from '@/lib/docs'

export function Sidebar({ current }: { current?: string }) {
  const docs = getDocs()
  return (
    <aside className="dx-side" aria-label="Documentation">
      {SECTIONS.map(section => (
        <div key={section}>
          <h5>{section}</h5>
          {docs.filter(d => d.section === section).map(d => (
            <a key={d.slug} href={`/docs/${d.slug}`} aria-current={current === d.slug ? 'page' : undefined}>{d.title}</a>
          ))}
        </div>
      ))}
      <div className="dx-cta">
        <strong>Rather have it built?</strong>
        Fast Track BTA builds asasvirtuais apps in 1 to 5 business days. <a href={FAST_TRACK}>Send a brief →</a>
      </div>
    </aside>
  )
}
