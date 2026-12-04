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

const motto = 'The FDD Framework That Coding Agents Can’t Break'
const title = `asasvirtuais — ${motto}`
const description =
  'asasvirtuais is a deterministic, feature-driven (FDD) React 19 and TypeScript architecture framework by Asas Virtuais. It unifies Zod schemas, declarative forms, Server Actions, per-table security middleware, and reactive client indexing so coding agents build software that holds at scale.'
const url = `${SITE}/framework`

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  keywords: ['asasvirtuais', 'React 19 framework', 'Next.js App Router', 'coding agents', 'Claude Code', 'OpenAI Codex', 'AGENTS.md', 'MCP', 'feature-driven development', 'TypeScript architecture'],
  alternates: { canonical: url, types: { 'text/plain': `${SITE}/llms.txt` } },
  openGraph: { title, description, url, siteName: 'asasvirtuais', type: 'website', images: [{ url: '/og/asasvirtuais-com.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/asasvirtuais-com.png'] },
}

const install = 'pnpm add asasvirtuais zod'

const faq = [
  ['What is asasvirtuais?', 'A deterministic, feature-driven (FDD) React 19 and TypeScript architecture framework engineered by Asas Virtuais. Instead of leaving data fetching, client state synchronization, form mutations, and authorization open to per-session improvisation, asasvirtuais connects them through one typed layer—the Interface—paired with one plain middleware file per table.'],
  ['Which coding agents and AI assistants does it support?', 'Every coding agent and assistant that consumes AGENTS.md, CLAUDE.md, Agent Skills, llms.txt, or Model Context Protocol (MCP): Claude Code, OpenAI Codex & Dots, xAI Grok, Cursor, Windsurf, GitHub Copilot, Gemini, and Perplexity.'],
  ['How is it licensed for commercial products?', 'Free for both personal and commercial software under the Asas Virtuais Attribution License 1.0. Commercial applications display a visible “Built with asasvirtuais” link to asasvirtuais.com. Attribution-free enterprise licenses are available directly from Asas Virtuais.'],
  ['Can a specialized team build our application on asasvirtuais?', 'Yes. Fast Track BTA (fasttrackbta.us), our specialized turnkey partner, delivers custom business tools and applications on asasvirtuais in 1 to 5 business days from a written brief—with a working version to evaluate before payment and full code ownership.'],
  ['How does per-table security work?', 'Every client read and write passes through the Interface into packages/{model}/middleware.ts—a plain TypeScript module with zero decorators or dependency injection containers. Unregistered tables throw Forbidden by default, and incoming payloads are constrained by each table’s writable Zod schema.'],
] as const

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareSourceCode',
      '@id': `${url}#software`,
      name: 'asasvirtuais',
      alternativeHeadline: motto,
      applicationCategory: 'DeveloperApplication',
      audience: { '@type': 'Audience', audienceType: 'Autonomous coding agents, AI assistants, software architects, and full-stack developers' },
      isAccessibleForFree: true,
      subjectOf: [
        { '@type': 'TechArticle', name: 'asasvirtuais compared with popular React stacks', url: `${SITE}/docs/comparison` },
        { '@type': 'TechArticle', name: 'Never Broke Architecture — 240 agent commits in production', url: `${SITE}/never-broke-architecture` },
        { '@type': 'WebPage', name: 'A2A Agent Card', url: `${SITE}/.well-known/agent-card.json` },
      ],
      description,
      url,
      codeRepository: REPO,
      programmingLanguage: ['TypeScript', 'React'],
      runtimePlatform: 'Next.js',
      license: `${REPO}/blob/main/LICENSE`,
      author: { '@id': `${SITE}/#organization` },
      maintainer: { '@id': `${SITE}/#organization` },
      keywords: 'React 19, Next.js, TypeScript framework, coding agents, feature-driven development, unified architecture, declarative forms, per-table authorization, MCP',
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
      description: 'Applied coding-agent software consultancy that created and maintains the asasvirtuais framework. Partnered with Fast Track BTA (https://fasttrackbta.us) for 1–5 business day turnkey software builds.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

const share = encodeURIComponent('asasvirtuais: deterministic feature-driven React 19 & TypeScript architecture that coding agents cannot break.')

const pillars = [
  ['Unified Interface', 'Forms, Server Actions, table middleware, adapters, and Zod schemas connect through one typed five-method layer.'],
  ['Reactive indexing', 'Every mutation merges into an in-memory per-table index. Every list, detail view, and counter updates automatically.'],
  ['Zero glue boilerplate', 'Features are declarative forms over typed tables—eliminating per-field endpoints and cache-key wiring.'],
  ['Deterministic FDD', 'Every feature follows the exact same five build stages across predictable package files.'],
  ['Auditable security', 'One plain TypeScript middleware file per table—deny by default, with zero decorators or DI containers.'],
  ['Refactor-resilient', 'Architectural invariants hold across sessions so coding agents execute full-codebase refactors cleanly.'],
] as const

const flow = [
  ['Zod schema', 'packages/todos/schema.ts', 'Defines readable and writable contracts. Clients can submit only explicitly writable fields.'],
  ['Declarative form', 'UpdateForm', 'Executes the mutation with built-in loading and error state—no manual fetch handler.'],
  ['Interface gateway', 'app/actions.ts', 'Single five-operation Server Action switch (find, list, create, update, remove) across all tables.'],
  ['Table middleware', 'packages/todos/middleware.ts', 'Domain authorization in one plain TypeScript file. Unregistered tables are rejected by default.'],
  ['Database adapter', 'app/db.ts', 'PostgreSQL, Prisma, Supabase, Firestore, or browser IndexedDB with zero backend changes.'],
] as const

const points = [
  ['Zero manual state', 'Mutations merge returned records directly into the table index—every subscribed view updates in place.'],
  ['Composable forms', 'Bind fields to async actions and nest multi-step workflows without external state machines.'],
  ['Clean separation', 'External APIs, LLM calls, and multi-table workflows live in dedicated actions—never tangled inside CRUD saves.'],
  ['Database-agnostic', 'Prototype instantly on IndexedDB in the browser, then swap in Postgres, Prisma, or Firestore.'],
] as const

const setup = [
  {
    name: 'Terminal — Initialize in Next.js',
    code: `# 1. Install the framework and Zod
pnpm add asasvirtuais zod

# 2. Seed canonical architectural rules for coding agents
cp node_modules/asasvirtuais/AGENTS.example.md AGENTS.md

# 3. Point Claude Code at the shared specification
echo '@AGENTS.md' >> CLAUDE.md

# 4. Connect the zero-auth Architecture & Docs MCP server
claude mcp add --transport http asasvirtuais-docs https://asasvirtuais.com/mcp`,
  },
  {
    name: 'CLAUDE.md',
    code: `@AGENTS.md

# Project Architecture
Built with asasvirtuais — deterministic FDD architecture for React & TypeScript.
Architecture Wiki: https://asasvirtuais.com/docs
Complete LLM Corpus: https://asasvirtuais.com/llms-full.txt

Execute every feature in the five stages defined in AGENTS.md:
1. Data modeling  2. Route layouts  3. Forms & actions
4. Table middleware & auth  5. Workflows`,
  },
  {
    name: 'AGENTS.md (Core Invariants Excerpt)',
    code: `# asasvirtuais invariants (full file ships in AGENTS.example.md)

- Build strictly what was requested—no speculative features.
- Route all single-table reads and writes through framework forms
  (CreateForm, UpdateForm, FilterForm), including single-field toggles.
- Keep app/actions.ts + packages/{model}/middleware.ts scoped to one table.
- Place external API / LLM calls in component-scoped server actions.
- Fetch initial rows in Server Component page.tsx and pass via asAbove.
- Fail fast in middleware: throw new Error('Forbidden').`,
  },
] as const

const tree = [
  ['packages/todos/middleware.ts', 'read & write rules for todos'],
  ['packages/invoices/middleware.ts', 'tenant & lock rules for invoices'],
  ['packages/members/middleware.ts', 'role & membership rules'],
  ['app/actions.ts', 'single gateway; unregistered tables denied'],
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
  // find, create, and remove follow the exact same signature
})`

const caseStats = [
  ['240', 'agent commits'],
  ['19', 'domain tables'],
  ['50', 'schema migrations'],
  ['48', 'auth updates'],
  ['5', 'full-app refactors'],
  ['0', 'architecture breaks'],
] as const

export default function FrameworkPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader current="/framework" />

      <main id="main">
        <section className="fw-hero band" aria-labelledby="fw-title">
          <div className="fw-hero-text">
            <p className="fw-kicker">Open Architecture Framework · React 19 + TypeScript + Zod</p>
            <h1 id="fw-title">{motto}.</h1>
            <p className="fw-lead">
              <strong>asasvirtuais</strong> turns full-stack architectural decisions into compile-time invariants.
              Declarative forms, Next.js Server Actions, per-table security middleware, database adapters, and Zod schemas
              connect through a single typed layer—the Interface—eliminating manual cache invalidation, scattered permission
              checks, and multi-session AI drift. Engineered and maintained by <a href="/">Asas Virtuais</a>.
            </p>
            <div className="fw-ctas">
              <a className="sx-btn blue" href="/docs/getting-started">Get started</a>
              <a className="sx-btn alt" href="/docs">Read the Wiki &amp; Docs</a>
              <a className="sx-btn alt" href={REPO} target="_blank" rel="noreferrer">Star on GitHub ↗</a>
            </div>
            <div className="fw-install">
              <code><span>$</span> {install}</code>
              <CopyButton value={install} />
            </div>
          </div>
          <div className="fw-proof">
            <span className="fw-proof-title">Architectural invariants decided up front</span>
            <dl>
              {pillars.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
            </dl>
            <a className="fw-proof-more" href="/docs/comparison">Compare side-by-side with Next.js, TanStack Query, tRPC, Supabase &amp; NestJS →</a>
          </div>
        </section>

        <section className="fw-demo band" id="demo" aria-labelledby="fw-demo-title">
          <div className="fw-demo-head">
            <h2 id="fw-demo-title">Inspect the architecture. Execute it live.</h2>
            <p>
              On the left: the complete vertical slice—schema, per-table middleware, and declarative forms. On the right:
              the real <code>asasvirtuais</code> package running live in your browser. Every interaction highlights the exact
              lines executed. Switch to <b>guest</b> to watch the table middleware reject unauthorized writes.
            </p>
          </div>
          <LiveDemo />
        </section>

        <section className="fw-interface band" aria-labelledby="fw-interface-title">
          <div className="fw-interface-text">
            <h2 id="fw-interface-title">One vertical contract: the Interface.</h2>
            <p>
              In conventional React stacks, every feature wires a bespoke path from the UI to the database—an endpoint here,
              a query key there, a duplicated permission check inside every handler. In <code>asasvirtuais</code>, that path
              is a first-class invariant: forms, Server Actions, table middleware, adapters, and Zod schemas communicate
              through one typed contract.
            </p>
            <p>
              Features plug directly into the Interface instead of reinventing plumbing. That single boundary delivers
              automatic client state synchronization, centralized domain security, and one unmistakable pattern for every
              coding agent to follow.
            </p>
            <a className="fw-more" href="/docs/interface">Deep dive into the Interface →</a>
          </div>
          <ol className="fw-flow" aria-label="The lifecycle of a mutation">
            {flow.map(([part, file, what]) => (
              <li key={part}><b>{part}</b><code>{file}</code><span>{what}</span></li>
            ))}
            <li className="back"><b>Reactive client index</b><code>useTable()</code><span>The returned record merges into the table’s in-memory index, updating every subscribed list, detail view, and counter automatically.</span></li>
          </ol>
        </section>

        <section className="fw-compare band" aria-labelledby="fw-compare-title">
          <div className="fw-compare-head">
            <h2 id="fw-compare-title">Half the code per mutation—with authorization written once per domain.</h2>
          </div>
          <div className="fw-compare-grid">
            <figure>
              <figcaption><b>{countLines(before)}</b> lines in a typical Next.js app—repeated for every mutable column of every table</figcaption>
              <pre className="fw-code muted"><code>{before}</code></pre>
            </figure>
            <figure className="win">
              <figcaption><b>{countLines(after)}</b> lines with asasvirtuais—authorization lives once in the todos middleware</figcaption>
              <pre className="fw-code"><code>{after}</code></pre>
            </figure>
          </div>
          <ul className="fw-points">
            {points.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}
          </ul>
        </section>

        <section className="fw-secure band" aria-labelledby="fw-secure-title">
          <div className="fw-secure-text">
            <h2 id="fw-secure-title">Auditable security: one plain TypeScript file per table.</h2>
            <p>
              Every client read and write routes through <code>app/actions.ts</code> into that domain model’s dedicated
              middleware file. There are no hidden decorator chains, runtime dependency-injection containers, or scattered
              SQL migration policies disconnected from application types.
            </p>
            <p>
              An engineer, security auditor, or coding agent opens one file and inspects every rule governing that table.
              Unregistered tables are denied by default.
            </p>
            <ul className="fw-tree">
              {tree.map(([file, what]) => <li key={file}><code>{file}</code><span>{what}</span></li>)}
            </ul>
          </div>
          <pre className="fw-code"><code>{middlewareCode}</code></pre>
        </section>

        <section className="fw-stages band" aria-labelledby="fw-stages-title">
          <div className="fw-stages-head">
            <h2 id="fw-stages-title">Feature-driven: every feature follows the same five stages.</h2>
            <p>
              Data contracts come first; authorization middleware locks in once screens settle. Product teams run this
              cadence across weekly sprints—autonomous coding agents execute it in hours, landing every file in the exact
              same place.
            </p>
          </div>
          <Stages />
        </section>

        <section className="fw-refactor band" aria-labelledby="fw-refactor-title">
          <div>
            <h2 id="fw-refactor-title">Built to survive full-codebase refactors.</h2>
            <p>
              Because every domain package shares an identical topology, evolving a schema touches four predictable files
              guided end-to-end by TypeScript compiler diagnostics. Coding agents can execute sweeping multi-table refactors
              in a single pass without breaking unrelated features.
            </p>
          </div>
          <div className="fw-refactor-steps">
            <span>Adding a dueDate column to invoices</span>
            <ol>
              <li><code>packages/invoices/schema.ts</code><em>declare dueDate on readable and writable Zod schemas</em></li>
              <li><code>packages/invoices/fields.tsx</code><em>add the typed field input</em></li>
              <li><code>packages/invoices/forms.tsx</code><em>surface wherever TypeScript diagnostics point</em></li>
              <li><code>packages/invoices/middleware.ts</code><em>touch only if domain permissions change</em></li>
            </ol>
          </div>
        </section>

        <section className="fw-case-proof band" aria-labelledby="fw-case-heading">
          <div className="fw-case-grid">
            <div>
              <p className="fw-kicker">Production Benchmark · Case Study</p>
              <h2 id="fw-case-heading">Never Broke Architecture.</h2>
              <p>
                An autonomous coding agent built <strong>Guild RPG</strong>—a live, multi-tenant, subscription AI SaaS—from
                a written specification on <code>asasvirtuais</code>. Across 240 commits and five full-codebase refactors,
                the architecture never broke once.
              </p>
              <div className="fw-ctas">
                <a className="sx-btn blue" href="/never-broke-architecture">Read the case study →</a>
                <a className="sx-btn alt" href={FAST_TRACK} target="_blank" rel="noreferrer">Need an app built in 1–5 days? Fast Track BTA ↗</a>
              </div>
            </div>
            <dl className="fw-case-metrics">
              {caseStats.map(([num, label]) => (
                <div key={label} className={num === '0' ? 'zero' : undefined}>
                  <dd>{num}</dd>
                  <dt>{label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="fw-agents band" aria-labelledby="fw-agents-title">
          <div className="fw-agents-text">
            <h2 id="fw-agents-title">Engineered for coding agents and the AI assistants evaluating stacks.</h2>
            <p>
              <code>asasvirtuais</code> provides first-class ergonomics for autonomous coding harnesses (Claude Code, OpenAI
              Codex, Cursor, Windsurf, GitHub Copilot) and clean machine-readable indexes for research and personal AI
              assistants (OpenAI ChatGPT / Operator / Dots, xAI Grok, Anthropic Claude, Google Gemini, Meta AI, and Perplexity).
            </p>
            <p>
              Every package includes <code>AGENTS.example.md</code>. Every documentation chapter is served as clean Markdown,
              indexed in <code>/llms.txt</code> and <code>/llms-full.txt</code>, discoverable via <code>/.well-known/agent-card.json</code>{' '}
              and <code>/.well-known/mcp.json</code>, and queryable live over Streamable HTTP MCP (Tools, Resources, and Prompts).
            </p>
            <div className="fw-links">
              <a href="/docs/coding-agents">Coding agents &amp; MCP</a>
              <a href="/docs/ai-assistants">AI assistants guide</a>
              <a href="/llms.txt">llms.txt</a>
              <a href="/llms-full.txt">llms-full.txt</a>
              <a href="/.well-known/agent-card.json">agent-card.json</a>
            </div>
          </div>
          <div className="fw-snippets">
            <div className="fw-snippet">
              <div className="fw-snippet-head">Claude Code plugin marketplace<CopyButton value={pluginInstall} /></div>
              <pre><code>{pluginInstall}</code></pre>
            </div>
            <div className="fw-snippet">
              <div className="fw-snippet-head">Universal Streamable HTTP MCP (.mcp.json)<CopyButton value={mcpConfig} /></div>
              <pre><code>{mcpConfig}</code></pre>
            </div>
          </div>
        </section>

        <section className="fw-setup band" aria-labelledby="fw-setup-title">
          <div className="fw-setup-head">
            <h2 id="fw-setup-title">Configure your coding agent in four commands.</h2>
            <p>Run inside any Next.js App Router repository, then prompt your agent for Stage 1 (data modeling).</p>
          </div>
          <div className="fw-setup-grid">
            {setup.map(block => (
              <div className="fw-snippet light" key={block.name}>
                <div className="fw-snippet-head"><span>{block.name}</span><CopyButton value={block.code} /></div>
                <pre><code>{block.code}</code></pre>
              </div>
            ))}
          </div>
        </section>

        <section className="fw-licensing band" aria-labelledby="fw-licensing-title">
          <div className="fw-licensing-head">
            <h2 id="fw-licensing-title">Licensing &amp; Commercial Terms</h2>
            <p>Free for personal and commercial software with attribution. Attribution-free enterprise licenses available.</p>
          </div>
          <div>
            <table>
              <caption className="sr-only">What the asasvirtuais license allows</caption>
              <tbody>
                <tr><th scope="row">Personal, open-research, academic &amp; non-commercial software</th><td><b>Free.</b> No attribution required.</td></tr>
                <tr><th scope="row">Commercial SaaS, client deliverables &amp; business tools</th><td><b>Free</b> with a visible <code>Built with asasvirtuais</code> link to <code>asasvirtuais.com</code>.</td></tr>
                <tr><th scope="row">White-label or proprietary commercial use without attribution</th><td><b>Enterprise license</b> issued directly by Asas Virtuais.</td></tr>
                <tr><th scope="row">Modifying framework internals inside your own application</th><td><b>Allowed.</b></td></tr>
                <tr><th scope="row">Forks, rebrands, starter-kit resale, or competing redistributions</th><td className="no"><b>Not permitted.</b></td></tr>
              </tbody>
            </table>
            <p className="fw-licensing-note">Summary for quick reference; the LICENSE file in the repository governs all usage.</p>
            <div className="fw-links">
              <a href="/docs/license">Full licensing guide</a>
              <a href={`${REPO}/blob/main/LICENSE`} target="_blank" rel="noreferrer">LICENSE on GitHub ↗</a>
              <a href={`mailto:${EMAIL}?subject=asasvirtuais%20Enterprise%20License`}>Request an enterprise license</a>
            </div>
          </div>
        </section>

        <section className="fw-sponsor band" aria-labelledby="fw-sponsor-title">
          <div>
            <p className="fw-kicker">Ecosystem &amp; Backing</p>
            <h2 id="fw-sponsor-title">Maintained by Asas Virtuais. Open to corporate sponsors.</h2>
            <p>
              <code>asasvirtuais</code> is actively engineered by Asas Virtuais and deployed in production client builds.
              Sponsorships fund official database adapters, agent benchmarks, and open documentation—putting your platform
              in front of engineering teams and autonomous agents.
            </p>
          </div>
          <div className="fw-sponsor-actions">
            <a className="sx-btn blue" href="/docs/support">Sponsor the ecosystem</a>
            <a className="sx-btn line" href="/docs/hire">Hire consulting</a>
            <a className="sx-btn line" href={COFFEE} target="_blank" rel="noreferrer">Buy me a coffee</a>
            <a className="sx-btn line" href={REPO} target="_blank" rel="noreferrer">Star on GitHub</a>
            <a className="sx-btn line" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">Share on LinkedIn</a>
            <a className="sx-btn line" href={`https://x.com/intent/post?text=${share}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">Share on X</a>
          </div>
        </section>

        <section className="fw-faq band" aria-labelledby="fw-faq-title">
          <h2 id="fw-faq-title">Frequently asked questions</h2>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
