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

const title = 'asasvirtuais: the feature-driven React framework for coding agents and junior developers'
const description =
  'asasvirtuais is a feature-driven React and TypeScript framework of architectural decisions, not just tools. Every feature is built the same way: less boilerplate, heavy refactors that hold, and all CRUD of every table through one plain middleware anyone can read. Free to use.'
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
  ['What is asasvirtuais?', 'A feature-driven React and TypeScript framework of architectural decisions, not just tools. Every feature is built the same way, in the same five stages, as forms on top of tables. That cuts boilerplate, keeps heavy refactors safe, and puts all CRUD of every table behind one plain middleware that a junior developer or a coding agent can read.'],
  ['Which coding agents does it work with?', 'Any agent that reads AGENTS.md or CLAUDE.md: Claude Code, Codex, Cursor, GitHub Copilot, Windsurf, Gemini CLI and others. There are Agent Skills, MCP servers and a Claude Code plugin too.'],
  ['Is it free?', 'Yes, for personal and commercial use. Commercial apps show “Built with asasvirtuais” linked to asasvirtuais.com. A commercial license without the credit is available from Asas Virtuais.'],
  ['Can someone build my app for me?', 'Yes. Fast Track BTA, our specialized partner, builds custom tools and apps on asasvirtuais in 1 to 5 business days. Send a project brief to desk@fasttrackbta.us, or ask your AI assistant to send it.'],
  ['Is it secure?', 'Every create, read, update and delete of every table goes through one CRUD interface into that table’s middleware, a plain file with no dependency injection or decorators. Unknown tables are refused by default, and users can only send the fields in a table’s writable schema.'],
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

const share = encodeURIComponent('asasvirtuais: a feature-driven React framework of architectural decisions. Build apps like Lego, not rocket science.')

const pillars = [
  ['Feature-driven', 'Every feature is built in the same five stages, from the schema to the workflow.'],
  ['Less boilerplate', 'A feature is a form on top of a table. No state code, no refetching, no cache keys.'],
  ['Safe to refactor', 'Every file has a fixed place, so heavy refactors don’t break the app.'],
  ['Security you can read', 'All CRUD of every table goes through one plain middleware. Nothing injected.'],
  ['Junior and AI ready', 'The architecture is decided once. Nobody has to invent it again.'],
] as const

const points = [
  ['No manual state', 'Operations return rows into a reactive index. Every list and detail view of the table follows it.'],
  ['Forms do the work', 'Fields plus an async action, nested into multi-step flows. CreateForm, UpdateForm and FilterForm for tables.'],
  ['CRUD stays CRUD', 'Side effects live in their own server actions, never mixed into a save.'],
  ['Any database', 'Postgres, Prisma, Firestore, or IndexedDB to prototype with no backend at all.'],
] as const

const tree = [
  ['packages/todos/middleware.ts', 'who may read and change todos'],
  ['packages/invoices/middleware.ts', 'who may read and change invoices'],
  ['packages/members/middleware.ts', 'who may read and change members'],
  ['app/actions.ts', 'one CRUD interface; unknown tables refused'],
] as const

const middlewareCode = `// packages/invoices/middleware.ts
export const invoices = asasvirtuaisInterface(schema, {
  list: async (props) => {
    const user = await currentUser()
    const query = { ...props.query, team: user.team }
    return db.list({ ...props, query })
  },
  update: async (props) => {
    const user = await currentUser()
    const invoice = await db.find(props)
    if (invoice.team !== user.team) throw new Error('Forbidden')
    if (invoice.paid) throw new Error('Paid invoices are locked')
    return db.update(props)
  },
  // find, create and remove: same file, same shape
})`

const comparison = [
  ['What you get', 'Tools: a router, a data library, a form library, an auth library. You decide how they fit together.', 'Decisions: where every file goes and how every feature is built, on top of Next.js and React.'],
  ['Backend', 'An endpoint, tRPC procedure or server action per operation, each with its own database access.', 'Five CRUD actions for every table. Server actions only for what isn’t CRUD.'],
  ['Client state', 'useState, Redux slices or React Query caches, kept in sync by hand.', 'One reactive index per table.'],
  ['After a save', 'invalidateQueries, revalidatePath, refetch, optimistic updates by hand.', 'Nothing. Every view follows the index.'],
  ['Loading data', 'Components fetch on mount.', 'Pages fetch on the server and hand rows down.'],
  ['Authorization', 'Checks inside each handler, or guards, decorators and providers wired by dependency injection.', 'One plain middleware per table. Unknown tables refused by default.'],
  ['Side effects', 'Mixed into the same handler as the save.', 'Their own server actions. CRUD stays CRUD.'],
  ['Multi-step flows', 'State machines, workflow engines.', 'Nested forms.'],
  ['File structure', 'A convention the agent may or may not follow.', 'A fixed place for every file.'],
  ['Build order', 'Whatever comes next.', 'Five stages, authorization last, on purpose.'],
  ['Refactors', 'Hunt through handlers, caches and checks spread across the app.', 'Every feature has the same shape, so changes land in predictable files.'],
  ['Who can work on it', 'Whoever already knows this codebase’s conventions.', 'Junior developers and coding agents, from day one.'],
] as const

export default function FrameworkPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader current="/framework" />

      <section className="fw-hero band">
        <div className="fw-hero-text">
          <h1>Build React apps like Lego, not rocket science.</h1>
          <p className="fw-lead">
            asasvirtuais is a feature-driven framework of architectural decisions, not just tools. Every feature is built
            the same way, so junior developers and coding agents ship faster, refactor without fear, and write security
            anyone can read. Open source, by Asas Virtuais.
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
        <div className="fw-proof">
          <span className="fw-proof-title">What it decides for you</span>
          <dl>
            {pillars.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
          <a className="fw-proof-more" href="#comparison">See how it compares →</a>
        </div>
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
          <h2>Less boilerplate: the same checkbox in half the code, with the permission check written once.</h2>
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

      <section className="fw-secure band">
        <div className="fw-secure-text">
          <h2>Security you can read: one middleware per table, nothing injected.</h2>
          <p>
            Every create, read, update and delete of every data model goes through the same CRUD interface and lands in
            that table’s middleware: one plain file per table. No guards, decorators and providers wired together by
            dependency injection, no magic deciding in one shot what runs where.
          </p>
          <p>
            A coding agent or a junior developer opens one file and sees every rule for that table. Rules that are this
            easy to read are rules that get written right, and reviewed.
          </p>
          <ul className="fw-tree">
            {tree.map(([file, what]) => <li key={file}><code>{file}</code><span>{what}</span></li>)}
          </ul>
        </div>
        <pre className="fw-code"><code>{middlewareCode}</code></pre>
      </section>

      <section className="fw-stages band">
        <div className="fw-stages-head">
          <h2>Feature-driven: every feature, the same five stages.</h2>
          <p>
            Data first, authorization last, on purpose. A team runs this order as a sprint; an agent runs it in hours, and
            every feature lands in the same files.
          </p>
        </div>
        <Stages />
      </section>

      <section className="fw-refactor band">
        <div>
          <h2>Heavy refactors hold.</h2>
          <p>
            Every feature has the same shape and every file has a fixed place. A change to the data model lands in
            predictable files, and TypeScript points at each one, so an agent can refactor the whole codebase in one pass
            without breaking what it didn’t touch.
          </p>
        </div>
        <div className="fw-refactor-steps">
          <span>Invoices get a due date</span>
          <ol>
            <li><code>packages/invoices/schema.ts</code><em>add the field to readable and writable</em></li>
            <li><code>packages/invoices/fields.tsx</code><em>its input</em></li>
            <li><code>packages/invoices/forms.tsx</code><em>wherever the types point</em></li>
            <li><code>packages/invoices/middleware.ts</code><em>only if a rule changes</em></li>
          </ol>
        </div>
      </section>

      <section className="fw-vs band" id="comparison">
        <div className="fw-vs-head">
          <h2>Compared with a typical React stack</h2>
          <p>
            Every React stack hands you tools. asasvirtuais hands you decisions. It runs on Next.js and React, and replaces
            the choices you would otherwise make again for every feature.
          </p>
        </div>
        <div className="fw-vs-table">
          <table>
            <thead><tr><th scope="col"><span className="sr">Topic</span></th><th scope="col">Typical React stack</th><th scope="col">asasvirtuais</th></tr></thead>
            <tbody>
              {comparison.map(([topic, them, us]) => (
                <tr key={topic}><th scope="row">{topic}</th><td data-l="Typical React stack">{them}</td><td data-l="asasvirtuais">{us}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fw-vs-more">
          The long version: <a href="https://dev.to/asasvirtuais/asasvirtuais-vs-everything-4h0o" target="_blank" rel="noreferrer">asasvirtuais vs everything</a>.
        </p>
      </section>

      <section className="fw-case band">
        <p>
          <b>Case study.</b> A coding agent built Guild RPG, a multi-tenant AI SaaS, on asasvirtuais.{' '}
          <a href="/never-broke-architecture">Read it</a>
        </p>
      </section>

      <section className="fw-agents band">
        <div className="fw-agents-text">
          <h2>Your agent, or your junior developer, reads the rules once.</h2>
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
