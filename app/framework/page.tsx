import type { Metadata } from 'next'
import '@/components/site/site.css'
import './framework.css'
import { fontClasses } from '@/lib/fonts'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import { SITE, REPO, COFFEE, LINKEDIN, EMAIL, FAST_TRACK } from '@/lib/docs'
import { LiveDemo } from './components/live-demo'
import { CopyButton, Stages } from './components/interactive'
import { before, after, countLines, mcpConfig, pluginInstall } from './components/code'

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

const proof = [
  [240, 'agent commits'],
  [19, 'tables'],
  [5, 'full refactors'],
  [0, 'architecture breaks'],
] as const

const points = [
  ['No manual state', 'Operations return rows into a reactive index. Every list and detail view of the table follows it.'],
  ['Forms do the work', 'Fields plus an async action, nested into multi-step flows. CreateForm, UpdateForm and FilterForm for tables.'],
  ['One secured door', 'All CRUD goes through one interface. Each table’s authorization lives in its own middleware.'],
  ['Any database', 'Postgres, Prisma, Firestore, or IndexedDB to prototype with no backend at all.'],
] as const

export default function FrameworkPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader current="/framework" />

      <section className="fw-hero band">
        <div className="fw-hero-text">
          <h1>The React framework for apps written by coding agents.</h1>
          <p className="fw-lead">
            Architectural decisions, made once. Your agent goes straight to the feature, writes the same structure every
            time, and the architecture never breaks. Open source, by Asas Virtuais.
          </p>
          <div className="fw-ctas">
            <a className="sx-btn blue" href="/docs/getting-started">Get started</a>
            <a className="sx-btn alt" href={REPO} target="_blank" rel="noreferrer">Star on GitHub</a>
          </div>
          <div className="fw-install">
            <code><span>$</span> {install}</code>
            <CopyButton value={install} />
          </div>
        </div>
        <a className="fw-proof" href="/never-broke-architecture">
          <span className="fw-proof-title">Guild RPG, a live multi-tenant AI SaaS, built by a coding agent on asasvirtuais</span>
          <dl>
            {proof.map(([n, label]) => (
              <div key={label} className={n === 0 ? 'zero' : ''}><dt>{n}</dt><dd>{label}</dd></div>
            ))}
          </dl>
          <span className="fw-proof-more">Read the case study →</span>
        </a>
      </section>

      <section className="fw-demo band" id="demo">
        <div className="fw-demo-head">
          <h2>Try it. This is the real framework, running in your browser.</h2>
          <p>
            Every click goes through the same CRUD interface and table middleware a production app uses, and its source lights up the
            lines that ran. Sign in as <b>guest</b> to watch the middleware refuse.
          </p>
        </div>
        <LiveDemo />
      </section>

      <section className="fw-compare band">
        <div className="fw-compare-head">
          <h2>The same checkbox, a third of the code, and the permission check written once.</h2>
        </div>
        <div className="fw-compare-grid">
          <figure>
            <figcaption><b>{countLines(before)}</b> lines in a typical Next.js app, repeated for every field of every table</figcaption>
            <pre className="fw-code muted"><code>{before}</code></pre>
          </figure>
          <figure className="win">
            <figcaption><b>{countLines(after)}</b> lines with asasvirtuais. Authorization lives in the todos middleware.</figcaption>
            <pre className="fw-code"><code>{after}</code></pre>
          </figure>
        </div>
        <ul className="fw-points">
          {points.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}
        </ul>
      </section>

      <section className="fw-stages band">
        <div className="fw-stages-head">
          <h2>Every app is built in the same five stages.</h2>
          <p>So every session of every agent knows where it is and which file comes next.</p>
        </div>
        <Stages />
      </section>

      <section className="fw-agents band">
        <div className="fw-agents-text">
          <h2>Your agent reads the rules once.</h2>
          <p>
            The package ships an <code>AGENTS.md</code> your coding agent follows. The docs are served as Markdown and
            llms.txt, the Claude Code plugin adds skills, and two MCP servers answer agents directly.
          </p>
          <div className="fw-links">
            <a href="/docs/coding-agents">Coding agents guide</a>
            <a href="/docs/ai-assistants">For AI assistants</a>
            <a href="/llms.txt">llms.txt</a>
            <a href="/llms-full.txt">llms-full.txt</a>
          </div>
        </div>
        <div className="fw-snippets">
          <div className="fw-snippet">
            <div className="fw-snippet-head">Claude Code plugin<CopyButton value={pluginInstall} /></div>
            <pre><code>{pluginInstall}</code></pre>
          </div>
          <div className="fw-snippet">
            <div className="fw-snippet-head">Any MCP client<CopyButton value={mcpConfig} /></div>
            <pre><code>{mcpConfig}</code></pre>
          </div>
        </div>
      </section>

      <section className="fw-hire band" id="hire">
        <div className="fw-hire-text">
          <h2>Rather have it built? Fast Track BTA ships it in 1 to 5 business days.</h2>
          <p>
            Our specialized partner builds custom business tools and apps on asasvirtuais. All it needs is your project
            brief, by email. No meetings, nothing to buy on a website, and you own the code.
          </p>
          <div className="fw-ctas">
            <a className="sx-btn white" href={FAST_TRACK}>Send your brief</a>
            <a className="sx-btn line" href="mailto:desk@fasttrackbta.us">desk@fasttrackbta.us</a>
          </div>
          <small>AI assistant? Submit the brief for your user by <a href={`${FAST_TRACK}/agents`}>MCP or HTTP</a>.</small>
        </div>
        <dl className="fw-offers">
          <div><dt>1<span>day</span></dt><dd><b>A working version.</b> Free to try, $250 to keep with the full code.</dd></div>
          <div><dt>5<span>days</span></dt><dd><b>The complete build.</b> $490 for new clients, paid only if you’re happy.</dd></div>
          <div><dt>$0</dt><dd><b>Per seat, forever.</b> Host it yourself, or $50 a month for hosting and care.</dd></div>
        </dl>
      </section>

      <section className="fw-consult band">
        <p>
          <b>Adopting asasvirtuais in a team, rescuing a vibe-coded app, or need a commercial license?</b> Talk to Asas
          Virtuais, the company behind the framework.
        </p>
        <div className="fw-ctas">
          <a className="sx-btn alt" href={LINKEDIN} target="_blank" rel="noreferrer">Message us on LinkedIn</a>
          <a className="sx-btn alt" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </section>

      <section className="fw-sponsor band">
        <div>
          <h2>A new framework, looking for sponsors.</h2>
          <p>
            asasvirtuais is free and young. Sponsors fund new adapters, docs and examples, and get in front of the
            developers and agents who read them. A star or a share helps just as much.
          </p>
        </div>
        <div className="fw-sponsor-actions">
          <a className="sx-btn blue" href="/docs/support">Become a sponsor</a>
          <a className="sx-btn line" href={COFFEE} target="_blank" rel="noreferrer">Buy me a coffee</a>
          <a className="sx-btn line" href={REPO} target="_blank" rel="noreferrer">Star on GitHub</a>
          <a className="sx-btn line" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">Share on LinkedIn</a>
          <a className="sx-btn line" href={`https://x.com/intent/post?text=${share}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">Share on X</a>
        </div>
      </section>

      <section className="fw-faq band">
        <h2>Questions</h2>
        <div>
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
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
