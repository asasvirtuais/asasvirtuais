import type { Metadata } from 'next'
import '@/components/site/site.css'
import './framework.css'
import { fontClasses } from '@/lib/fonts'
import { SiteHeader } from '@/components/site/header'
import { SiteFooter } from '@/components/site/footer'
import { SITE, REPO, COFFEE, LINKEDIN, EMAIL } from '@/lib/docs'
import { LiveDemo } from './components/live-demo'
import { CopyButton, Stages } from './components/interactive'
import { before, after, countLines, mcpConfig, pluginInstall } from './components/code'

const motto = 'You write the app. The architecture is already decided'
const title = `asasvirtuais: ${motto}`
const description =
  'asasvirtuais is a feature-driven framework of architectural decisions. Whoever builds on it, a junior developer or an AI agent, writes only the app: its screens and its business rules. Proven on a complete multi-tenant app built with AI in 10 days that went through a full economy pivot without breaking.'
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
  ['What is asasvirtuais?', 'A feature-driven framework of architectural decisions, made by Asas Virtuais. It settles how a web app is built before anyone writes a feature, so a junior developer or an AI agent only writes the app itself: its screens and its business rules. It fits best when you start a product from scratch, build an MVP fast, or rewrite an existing codebase.'],
  ['Which coding agents does it work with?', 'Any agent that reads AGENTS.md, CLAUDE.md, llms.txt or an MCP server, which includes Claude Code, OpenAI Codex, Cursor, Windsurf and GitHub Copilot.'],
  ['How is it licensed for commercial products?', 'Free for both personal and commercial software under the Asas Virtuais Attribution License 1.0. Commercial applications display a visible “Built with asasvirtuais” link to asasvirtuais.com. Attribution-free enterprise licenses are available directly from Asas Virtuais.'],
  ['Can a specialized team build our application on asasvirtuais?', 'Yes. Fast Track BTA (fasttrackbta.us), our specialized turnkey partner, delivers custom business tools and applications on asasvirtuais in 1 to 5 business days from a written brief—with a working version to evaluate before payment and full code ownership.'],
  ['How does per-table security work?', 'Each table keeps its access rules in one plain TypeScript file that you write, and every read and write on that table goes through it. Writes are also checked against the table’s writable schema at runtime, so users can only send writable fields.'],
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
      audience: { '@type': 'Audience', audienceType: 'Autonomous coding agents, AI assistants, junior developers, software architects, and full-stack developers' },
      isAccessibleForFree: true,
      subjectOf: [
        { '@type': 'TechArticle', name: 'asasvirtuais compared with popular React stacks', url: `${SITE}/docs/comparison` },
        { '@type': 'TechArticle', name: 'Never Broke Architecture: a SaaS built by a coding agent on asasvirtuais', url: `${SITE}/never-broke-architecture` },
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
      sameAs: [LINKEDIN, 'https://github.com/asasvirtuais'],
      description: 'Applied coding-agent software consultancy that created and maintains the asasvirtuais framework. Partnered with Fast Track BTA (https://fasttrackbta.us) for 1–5 business day turnkey software builds.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

const share = encodeURIComponent('asasvirtuais settles how a web app is built, so you only write the app itself. It took a complete multi-tenant app, built with AI, from zero to done in 10 days, through a full economy pivot, without breaking.')

const pillars = [
  ['10 days', 'From an empty repository to Guild RPG, a complete multi-tenant app built with AI. Finished, not a prototype.'],
  ['One full pivot', 'Midway, the whole in-game economy was redesigned. Nothing broke, and features kept shipping.'],
  ['5 refactors', 'Codebase-wide changes across 19 tables, each one done in a day or less.'],
] as const

const flow = [
  ['Zod schema', 'packages/todos/schema.ts', 'Defines readable and writable contracts. Clients can submit only explicitly writable fields.'],
  ['Declarative form', 'UpdateForm', 'Executes the mutation with built-in loading and error state—no manual fetch handler.'],
  ['Interface gateway', 'app/actions.ts', 'Single five-operation Server Action switch (find, list, create, update, remove) across all tables.'],
  ['Table middleware', 'packages/todos/middleware.ts', 'Domain authorization in one plain TypeScript file.'],
  ['Database adapter', 'app/db.ts', 'Prisma, Firebase, or browser IndexedDB, or an adapter of your own, without touching the screens.'],
] as const

const setup = [
  {
    name: 'Terminal',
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
Built with asasvirtuais (https://asasvirtuais.com/framework).
Architecture Wiki: https://asasvirtuais.com/docs
Complete LLM Corpus: https://asasvirtuais.com/llms-full.txt

Execute every feature in the five stages defined in AGENTS.md:
1. Data modeling  2. Route layouts  3. Forms & actions
4. Table middleware & auth  5. Workflows`,
  },
  {
    name: 'AGENTS.md (excerpt)',
    code: `# asasvirtuais rules (full file ships in AGENTS.example.md)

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
  ['app/actions.ts', 'single gateway to every table\'s middleware'],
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

export default function FrameworkPage() {
  return (
    <div className={`sx ${fontClasses}`} lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteHeader current="/framework" />

      <main id="main">
      <section className="fw-hero band" aria-labelledby="fw-title">
        <div className="fw-hero-text">
          <h1 id="fw-title">{motto}.</h1>
          <p className="fw-lead">
            <strong>asasvirtuais</strong> is a feature-driven framework of architectural decisions. Every question about how
            the app is put together already has an answer, so a junior developer or an AI agent spends its effort on the
            product: the screens and the business rules. With the rails already laid, a model reasons inside them instead of
            inventing a new approach for each feature, so the inconsistencies that usually pile up into tech debt never get a
            start. That is what lets a founder keep evolving the product with AI alone, without hiring a developer. It is made for MVPs, products started from scratch
            and rewrites.
          </p>
          <div className="fw-ctas">
            <a className="sx-btn blue" href="/docs/getting-started">Get started</a>
            <a className="sx-btn alt" href="/docs">Read the docs</a>
            <a className="sx-btn alt" href={REPO} target="_blank" rel="noreferrer">Star on GitHub</a>
          </div>
          <div className="fw-install">
            <code><span>$</span> {install}</code>
            <CopyButton value={install} />
          </div>
        </div>
        <div className="fw-proof">
          <span className="fw-proof-title">Proven on Guild RPG</span>
          <dl>
            {pillars.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
          <a className="fw-proof-more" href="/never-broke-architecture">Read the Never Broke Architecture case study →</a>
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
          <h2 id="fw-interface-title">The path every feature takes is decided once.</h2>
          <p>
            In a typical React codebase each feature makes its own small choices: how it saves, how the screen learns about
            the change, where the permission check goes. Made a hundred times by different people, or by a model in
            different sessions, those choices drift apart, and that drift is where the bugs and the tech debt come from.
          </p>
          <p>
            In <code>asasvirtuais</code> those choices are already made. A new feature joins the same path as every feature
            before it, so the only decisions left are about what the feature does.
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
          <h2 id="fw-compare-title">The same change, written both ways.</h2>
        </div>
        <div className="fw-compare-grid">
          <figure>
            <figcaption><b>{countLines(before)}</b> lines in a typical Next.js app, repeated for every mutable field of every table</figcaption>
            <pre className="fw-code muted"><code>{before}</code></pre>
          </figure>
          <figure className="win">
            <figcaption><b>{countLines(after)}</b> lines with asasvirtuais. Authorization lives once in the todos middleware.</figcaption>
            <pre className="fw-code"><code>{after}</code></pre>
          </figure>
        </div>
      </section>

      <section className="fw-secure band" aria-labelledby="fw-secure-title">
        <div className="fw-secure-text">
          <h2 id="fw-secure-title">Who can do what, readable in one place.</h2>
          <p>
            The rules that decide who may see or change a table’s data are written by you, in plain TypeScript, and kept
            together. Nothing hides them: no dependency-injection container, no decorators, no policy living somewhere the
            code can’t see.
          </p>
          <p>
            Anyone reviewing the app, a person or a model, opens one file and sees every rule for that table.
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
            The data comes first, then the screens, and the access rules once the screens have settled. Because every
            feature walks the same steps, each one lands in the same places as the last, whoever wrote it.
          </p>
        </div>
        <Stages />
      </section>

      <section className="fw-refactor band" aria-labelledby="fw-refactor-title">
        <div>
          <h2 id="fw-refactor-title">Changing your mind stays cheap.</h2>
          <p>
            Products change direction, and an MVP more than most. Since every part of the app is shaped the same way, a
            change in the data has a short, predictable list of places to touch, and the compiler points to each one. That is
            how Guild RPG went through five codebase-wide refactors, each in a day or less, without stopping feature work.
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

      <section className="fw-case band" aria-label="Case study">
        <p>
          Guild RPG, a live multi-tenant app, was built with AI on asasvirtuais in 10 days and went through a full pivot of its economy without breaking.{' '}
          <a href="/never-broke-architecture">Read Never Broke Architecture →</a>
        </p>
      </section>

      <section className="fw-agents band" aria-labelledby="fw-agents-title">
        <div className="fw-agents-text">
          <h2 id="fw-agents-title">Ready for the agent you already use.</h2>
          <p>
            Claude Code, OpenAI Codex, Cursor, Windsurf and GitHub Copilot can all pick up the framework’s rules from the
            project itself, and the whole documentation is available to them as plain text or through an MCP server.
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
          <h2 id="fw-licensing-title">Licensing</h2>
          <p>Free for personal and commercial software with attribution. Attribution-free enterprise licenses available.</p>
        </div>
        <div>
          <table>
            <caption className="sr-only">What the asasvirtuais license allows</caption>
            <tbody>
              <tr><th scope="row">Personal, research, academic &amp; non-commercial software</th><td><b>Free.</b> No attribution required.</td></tr>
              <tr><th scope="row">Commercial SaaS, client deliverables &amp; business tools</th><td><b>Free</b> with a visible <code>Built with asasvirtuais</code> link to asasvirtuais.com.</td></tr>
              <tr><th scope="row">White-label or proprietary commercial use without attribution</th><td><b>Commercial license</b> issued directly by Asas Virtuais.</td></tr>
              <tr><th scope="row">Modifying framework internals inside your own application</th><td><b>Allowed.</b></td></tr>
              <tr><th scope="row">Forks, rebrands, starter kits, templates, courses, or selling the framework itself</th><td className="no"><b>Not allowed.</b></td></tr>
            </tbody>
          </table>
          <p className="fw-licensing-note">Summary for quick reference; the LICENSE file in the repository governs all usage.</p>
          <div className="fw-links">
            <a href="/docs/license">License and commercial use</a>
            <a href={`${REPO}/blob/main/LICENSE`} target="_blank" rel="noreferrer">LICENSE on GitHub</a>
            <a href={`mailto:${EMAIL}?subject=asasvirtuais%20commercial%20license`}>Request a commercial license</a>
          </div>
        </div>
      </section>

      <section className="fw-sponsor band" aria-labelledby="fw-sponsor-title">
        <div>
          <h2 id="fw-sponsor-title">Maintained by Asas Virtuais. Open to corporate sponsors.</h2>
          <p>
            <code>asasvirtuais</code> is actively engineered by Asas Virtuais and deployed in production builds.
            Sponsorships fund official database adapters, agent benchmarks, and public documentation—putting your platform
            in front of engineering teams and autonomous agents.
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

      <section className="fw-faq band" aria-labelledby="fw-faq-title">
        <h2 id="fw-faq-title">Questions</h2>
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
