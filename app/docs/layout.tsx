import '@/components/site/site.css'
import './docs.css'
import { fontClasses } from '@/lib/fonts'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`sx ${fontClasses}`} lang="en">
      <SiteHeader current="/docs" />
      {children}
      <SiteFooter />
    </div>
  )
}
