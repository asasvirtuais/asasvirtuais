import type { Metadata } from 'next'
import '@/components/site/site.css'
import './framework.css'
import { fontClasses } from '@/lib/fonts'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import { SITE, REPO, COFFEE, LINKEDIN, EMAIL, FAST_TRACK } from '@/lib/docs'
import { LiveDemo } from './components/live-demo'
import { CopyButton, Compare, Stages, CountUp } from './components/interactive'
import { demoCode, before, after, mcpConfig } from './components/code'

const title = 'asasvirtuais: the React framework for apps written by coding agents'
const description =
  'asasvirtuais is a React and TypeScript framework of architectural decisions for AI-coded apps: forms on top of tables, one CRUD interface, a reactive index and table middleware. Free to use. Proven across 240 agent commits with 0 architecture breaks.'
const url = `${SITE}/framework`

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  keywords: ['asasvirtuais', 'React framework', 'Next.js', 'coding agents', 'AI-coded apps', 'Claude Code', 'AGENTS.md', 'CRUD', 'forms', 'vibe coding'],
  alternates: { canonical: url, types: { 'text/plain': `${SITE}/llms.txt` } },
  openGraph: { title, description, url, siteName: 'asasvirtuais', type: 'website', images: [{ url: '/og/asasvirtuais-com.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/asasvirtuais-com.png'] },
}

const install = 'pnpm add asasvirtuais zod'

const faq = [
  ['What is asasvirtuais?', 'A React and TypeScript framework made of architectural decisions for apps written by coding agents. It fixes where state lives, how forms reach the server, how views stay in sync and where authorization goes, so the agent writes the same structure every time.'],
  ['Which coding agents does it work with?', 'Any agent that reads AGENTS.md or CLAUDE.md: Claude Code, Codex, Cursor, GitHub Copilot, Windsurf, Gemini CLI and others. There are Agent Skills, MCP servers and a Claude Code plugin too.'],
  ['Is it free?', 'Yes, for personal and commercial use. Commercial apps show “Built with asasvirtuais” linked to asasvirtuais.com. A commercial license without the credit is available from Asas Virtuais.'],
  ['Can someone build my app for me?', 'Yes. Fast Track BTA, our specialized partner, builds custom tools and apps on asasvirtuais in 1 to 5 business days. Send a project brief to desk@fasttrackbta.us, or ask your AI assistant to send it.'],
  ['Is it secure?', 'Every read and write of a table goes through that table’s middleware, and unknown tables are refused by default. Users can only send the fields in a table’s writable schema.'],
] as const

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareSourceCode',
      '@id': `${url}#software`,
      name: 'asasvirtuais',
      description,
      url,
      codeRepository: REPO,
      programmingLanguage: ['TypeScript', 'React'],
      runtimePlatform: 'Next.js',
      license: `${REPO}/blob/main/LICENSE`,
      author: { '@id': `${SITE}/#organization` },
      maintainer: { '@id': `${SITE}/#organization` },
      keywords: 'React, Next.js, framework, coding agents, CRUD, forms, authorization',
      sameAs: ['https://www.npmjs.com/package/asasvirtuais', REPO],
    },
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Asas Virtuais',
      url: SITE,
      logo: `${SITE}/brand/logo-light.png`,
      email: EMAIL,
      slogan: 'Fast like AI, safe like engineering.',
      sameAs: [LINKEDIN, 'https://github.com/asasvirtuais'],
      description: 'Software consulting company that owns and maintains the asasvirtuais framework. Its specialized partner Fast Track BTA (https://fasttrackbta.us) builds apps on it for clients.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

const share = encodeURIComponent('asasvirtuais: the React framework for apps written by coding agents. 240 agent commits, 0 architecture breaks.')

export default function FrameworkPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader current="/framework" />

      <section className="fw-hero">
        <div className="fw-grid-bg" aria-hidden />
        <p className="fw-kicker">Open-source React framework · by Asas Virtuais</p>
        <h1>The React framework for apps written by <em>coding agents</em>.</h1>
        <p className="fw-lead">
          Architectural decisions, made once. Your agent goes straight to the feature, writes the same structure every
          time, and the architecture never breaks.
        </p>
        <div className="fw-ctas">
          <a className="sx-btn blue" href="/docs/getting-started">Get started →</a>
          <a className="sx-btn alt" href={REPO} target="_blank" rel="noreferrer">★ Star on GitHub</a>
        </div>
        <div className="fw-install">
          <code><span>$</span> {install}</code>
          <CopyButton value={install} />
        </div>
        <p className="fw-built">Rather have it built? <a href={FAST_TRACK}>Fast Track BTA delivers in 1 to 5 business days →</a></p>
      </section>

      <section className="fw-proof">
        <a href="/never-broke-architecture" className="fw-proof-inner">
          <span className="fw-proof-label">Case study · Guild RPG, a live multi-tenant AI SaaS built by a coding agent</span>
          <div className="fw-numbers">
            <div><b><CountUp value={240} /></b><span>agent commits</span></div>
            <div><b><CountUp value={19} /></b><span>tables</span></div>
            <div><b><CountUp value={48} /></b><span>auth rule changes</span></div>
            <div><b><CountUp value={5} /></b><span>full refactors</span></div>
            <div className="zero"><b>0</b><span>architecture breaks</span></div>
          </div>
          <span className="fw-proof-more">Read the case study →</span>
        </a>
      </section>

      <section className="fw-section" id="demo">
        <div className="fw-head">
          <p className="fw-kicker">Live</p>
          <h2>Try it. This is the real framework.</h2>
          <p>
            The app on the right runs asasvirtuais in your browser, on an in-memory database. Check a todo and watch the
            stats follow with no state code. Then sign in as <b>guest</b> and try to change the owner&apos;s todos: the
            table middleware refuses, in one place.
          </p>
        </div>
        <div className="fw-split">
          <pre className="fw-code tall"><code>{demoCode}</code></pre>
          <LiveDemo />
        </div>
      </section>

      <section className="fw-section">
        <div className="fw-two">
          <div className="fw-head">
            <p className="fw-kicker">Less code, fewer decisions</p>
            <h2>One obvious way to do everything.</h2>
            <ul className="fw-points">
              <li><b>No manual state.</b> Operations return rows into a reactive index, and every list and detail view follows it.</li>
              <li><b>Forms do the work.</b> Fields plus an async action, nested into multi-step flows. CreateForm, UpdateForm and FilterForm for tables.</li>
              <li><b>One secured door per domain.</b> All CRUD goes through one interface; each table’s authorization lives in its own middleware.</li>
              <li><b>Any database.</b> Postgres, Prisma, Firestore, or IndexedDB to prototype with no backend.</li>
            </ul>
          </div>
          <Compare before={before} after={after} />
        </div>
      </section>

      <section className="fw-section">
        <div className="fw-head center">
          <p className="fw-kicker">The build</p>
          <h2>Every app is built in the same five stages.</h2>
        </div>
        <Stages />
      </section>

      <section className="fw-section fw-agents">
        <div className="fw-two">
          <div className="fw-head">
            <p className="fw-kicker">Made for agents</p>
            <h2>Your agent reads the rules once.</h2>
            <p>
              The package ships an <code>AGENTS.md</code> your coding agent follows. The docs are served as Markdown and
              llms.txt, the Claude Code plugin adds skills, and two MCP servers answer agents directly.
            </p>
            <div className="fw-agent-links">
              <a href="/docs/coding-agents">Coding agents guide →</a>
              <a href="/docs/ai-assistants">For AI assistants →</a>
              <a href="/llms.txt">llms.txt</a>
              <a href="/llms-full.txt">llms-full.txt</a>
            </div>
          </div>
          <div className="fw-stack">
            <div className="fw-snippet">
              <div className="fw-snippet-head">Claude Code<CopyButton value={'/plugin marketplace add asasvirtuais/asasvirtuais-framework\n/plugin install asasvirtuais@asasvirtuais'} /></div>
              <pre><code>{'/plugin marketplace add asasvirtuais/asasvirtuais-framework\n/plugin install asasvirtuais@asasvirtuais'}</code></pre>
            </div>
            <div className="fw-snippet">
              <div className="fw-snippet-head">Any MCP client<CopyButton value={mcpConfig} /></div>
              <pre><code>{mcpConfig}</code></pre>
            </div>
          </div>
        </div>
      </section>

      <section className="fw-section">
        <div className="fw-hire">
          <div className="fw-card dark">
            <p className="fw-kicker">Have it built</p>
            <h3>Fast Track BTA</h3>
            <p>
              Our specialized partner builds custom business tools and apps on asasvirtuais. All it needs is your project
              brief. No meetings, no purchases on the site.
            </p>
            <ul>
              <li><b>1 business day:</b> a working version. Free to try, $250 to keep.</li>
              <li><b>5 business days:</b> the complete build. $490 for new clients, paid only if you’re happy.</li>
              <li>You own the code. No per-seat fees.</li>
            </ul>
            <div className="fw-ctas">
              <a className="sx-btn" href={FAST_TRACK}>Send your brief →</a>
              <a className="sx-btn ghost" href="mailto:desk@fasttrackbta.us">desk@fasttrackbta.us</a>
            </div>
            <small>AI assistant? Submit the brief through <a href={`${FAST_TRACK}/agents`}>MCP or HTTP</a>.</small>
          </div>
          <div className="fw-card">
            <p className="fw-kicker">Framework and consulting</p>
            <h3>Asas Virtuais</h3>
            <p>
              The company behind asasvirtuais. We help startups and teams build with coding agents on an architecture
              that holds, rescue vibe-coded apps, and grant commercial licenses.
            </p>
            <div className="fw-ctas">
              <a className="sx-btn alt" href={LINKEDIN} target="_blank" rel="noreferrer">Message us on LinkedIn</a>
              <a className="sx-btn alt" href={`mailto:${EMAIL}`}>Email</a>
            </div>
          </div>
        </div>
      </section>

      <section className="fw-sponsor">
        <div>
          <p className="fw-kicker">Support</p>
          <h2>A new framework, looking for sponsors.</h2>
          <p>
            asasvirtuais is free and young. Sponsors fund new adapters, docs and examples, and get in front of the
            developers and agents who read them.
          </p>
        </div>
        <div className="fw-sponsor-actions">
          <a className="sx-btn blue" href="/docs/support">Become a sponsor</a>
          <a className="sx-btn alt" href={COFFEE} target="_blank" rel="noreferrer">☕ Buy me a coffee</a>
          <a className="sx-btn alt" href={REPO} target="_blank" rel="noreferrer">★ Star on GitHub</a>
          <a className="sx-btn alt" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">Share on LinkedIn</a>
          <a className="sx-btn alt" href={`https://x.com/intent/post?text=${share}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">Share on X</a>
        </div>
      </section>

      <section className="fw-section fw-faq">
        <div className="fw-head center"><h2>Questions</h2></div>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <p className="fw-license">
          Free for personal and commercial use under the <a href="/docs/license">Asas Virtuais Attribution License</a>.
          Commercial apps show “Built with asasvirtuais”.
        </p>
      </section>

      <SiteFooter />
    </div>
  )
}
