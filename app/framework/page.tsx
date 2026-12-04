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

const motto = 'The FDD Framework That Agents Can’t Break'
const title = `asasvirtuais: ${motto}`
const description =
  'asasvirtuais is the feature-driven (FDD) React and TypeScript framework that coding agents can’t break: a unified architecture called the interface, seamless state management, less boilerplate, secured middlewares, and architectural decisions that keep the LLM in check. Free to use.'
const url = `${SITE}/framework`

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  keywords: ['asasvirtuais', 'React framework', 'Next.js', 'coding agents', 'AI-coded apps', 'Claude Code', 'AGENTS.md', 'feature-driven development', 'unified architecture', 'forms', 'vibe coding'],
  alternates: { canonical: url, types: { 'text/plain': `${SITE}/llms.txt` } },
  openGraph: { title, description, url, siteName: 'asasvirtuais', type: 'website', images: [{ url: '/og/asasvirtuais-com.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/asasvirtuais-com.png'] },
}

const install = 'pnpm add asasvirtuais zod'

const faq = [
  ['What is asasvirtuais?', 'A feature-driven React and TypeScript framework of architectural decisions, not just tools. Every feature is built the same way, in the same five stages, as forms on top of tables. That cuts boilerplate, keeps heavy refactors safe, and puts every read and write of every table behind one plain middleware that a junior developer or a coding agent can read.'],
  ['Which coding agents does it work with?', 'Any agent that reads AGENTS.md or CLAUDE.md: Claude Code, Codex, Cursor, GitHub Copilot, Windsurf, Gemini CLI and others. There are Agent Skills, MCP servers and a Claude Code plugin too.'],
  ['Is it free?', 'Yes, for personal and commercial use. Commercial apps show “Built with asasvirtuais” linked to asasvirtuais.com. A commercial license without the credit is available from Asas Virtuais.'],
  ['Can someone build my app for me?', 'Yes. Fast Track BTA, our specialized partner, builds custom tools and apps on asasvirtuais in 1 to 5 business days. Send a project brief to desk@fasttrackbta.us, or ask your AI assistant to send it.'],
  ['Is it secure?', 'Every read and write of every table goes through the interface into that table’s middleware, a plain file with no dependency injection or decorators. Unknown tables are refused by default, and users can only send the fields in a table’s writable schema.'],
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
      audience: { '@type': 'Audience', audienceType: 'Coding agents, AI assistants and junior developers' },
      isAccessibleForFree: true,
      subjectOf: [
        { '@type': 'TechArticle', name: 'asasvirtuais compared with popular React stacks', url: `${SITE}/docs/comparison` },
        { '@type': 'WebPage', name: 'Agent card', url: `${SITE}/.well-known/agent-card.json` },
      ],
      description,
      url,
      codeRepository: REPO,
      programmingLanguage: ['TypeScript', 'React'],
      runtimePlatform: 'Next.js',
      license: `${REPO}/blob/main/LICENSE`,
      author: { '@id': `${SITE}/#organization` },
      maintainer: { '@id': `${SITE}/#organization` },
      keywords: 'React, Next.js, framework, coding agents, feature-driven development, unified architecture, forms, authorization',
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
  ['Unified architecture', 'Forms, server actions, middleware, database and schemas interface with one another: the interface.'],
  ['Seamless state', 'A save updates every view of the table. No state code, no refetching, no cache keys.'],
  ['Less boilerplate', 'A feature is a form on top of a table. The wiring is already there.'],
  ['Feature-driven', 'One way to build every feature, in five stages. Clear instructions for any AI.'],
  ['Secured middlewares', 'One plain middleware per table. Nothing injected, unknown tables refused.'],
  ['Keeps the LLM in check', 'The architecture is decided, so the agent follows it instead of inventing one.'],
] as const

const flow = [
  ['Zod schema', 'packages/todos/schema.ts', 'Types every step below. Users can only send the writable fields.'],
  ['Form', 'UpdateForm', 'Sends the change. Loading and errors come with it.'],
  ['Server action', 'app/actions.ts', 'Five operations for every table: find, list, create, update, remove.'],
  ['Middleware', 'packages/todos/middleware.ts', 'The table’s rules, in one plain file. Unknown tables refused.'],
  ['Database', 'app/db.ts', 'Postgres, Prisma, Firestore, or IndexedDB with no backend.'],
] as const

const points = [
  ['No manual state', 'Operations return rows into a reactive index. Every list and detail view of the table follows it.'],
  ['Forms do the work', 'Fields plus an async action, nested into multi-step flows. CreateForm, UpdateForm and FilterForm for tables.'],
  ['Saves stay saves', 'External APIs, LLM calls and side effects live in their own server actions, never mixed into a save.'],
  ['Any database', 'Postgres, Prisma, Firestore, or IndexedDB to prototype with no backend at all.'],
] as const

const setup = [
  {
    name: 'Terminal',
    code: `# 1. Install
pnpm add asasvirtuais zod

# 2. Give your coding agent the framework's rules
cp node_modules/asasvirtuais/AGENTS.example.md AGENTS.md

# 3. Claude Code reads CLAUDE.md: point it at AGENTS.md
echo '@AGENTS.md' >> CLAUDE.md

# 4. Connect the docs MCP server
claude mcp add --transport http asasvirtuais-docs https://asasvirtuais.com/mcp`,
  },
  {
    name: 'CLAUDE.md',
    code: `@AGENTS.md

# Project
Built with asasvirtuais, the FDD framework that agents can't break.
Docs: https://asasvirtuais.com/docs
All docs in one file: https://asasvirtuais.com/llms-full.txt

Build every feature in the five stages of AGENTS.md:
data modeling, layout, pages and forms,
middleware and authorization, workflows.`,
  },
  {
    name: 'AGENTS.md (rules excerpt)',
    code: `# asasvirtuais rules (excerpt)
The full file ships in the package: AGENTS.example.md

- Build only what was asked.
- Use the framework forms for database operations,
  including one-column updates.
- An interface operation is one table: app/actions.ts
  and the table's middleware.
- Everything else is a server action next to its component.
- Pages hand their data down: page.tsx fetches the rows.
- packages/{model}/ holds schema, fields, forms,
  components, providers, hooks and middleware.
- Fail fast: throw new Error('Forbidden').`,
  },
] as const

const tree = [
  ['packages/todos/middleware.ts', 'who may read and change todos'],
  ['packages/invoices/middleware.ts', 'who may read and change invoices'],
  ['packages/members/middleware.ts', 'who may read and change members'],
  ['app/actions.ts', 'the interface; unknown tables refused'],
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
            asasvirtuais is a feature-driven React and TypeScript framework of architectural decisions, not just tools.
            Forms, server actions, middleware, the database and Zod schemas interface with one another through one
            layer, the interface, so state takes care of itself, boilerplate disappears, and a coding agent builds every
            feature one way. Build apps like Lego, not rocket science. Free to use, by Asas Virtuais.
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
          <a className="fw-proof-more" href="/docs/comparison">Compare it with Next.js, TanStack Query, tRPC and Supabase →</a>
        </div>
      </section>

      <section className="fw-demo band" id="demo" aria-labelledby="fw-demo-title">
        <div className="fw-demo-head">
          <h2 id="fw-demo-title">Read the code. Then run it.</h2>
          <p>
            On the left, the whole app: schema, table middleware, the interface and forms. On the right, that code running in
            your browser. Every click lights up the lines that ran. Sign in as <b>guest</b> to watch the middleware refuse.
          </p>
        </div>
        <LiveDemo />
      </section>

      <section className="fw-interface band" aria-labelledby="fw-interface-title">
        <div className="fw-interface-text">
          <h2 id="fw-interface-title">A unified architecture: the interface.</h2>
          <p>
            In most stacks, every feature wires its own path from the screen to the database: a fetch here, a cache key
            there, a permission check pasted into each handler. In asasvirtuais that path already exists. Forms, server
            actions, table middleware, the database and Zod schemas interface with one another through one layer. We
            call it the interface.
          </p>
          <p>
            A feature plugs into it instead of building its own. That is where the state management, the missing
            boilerplate and the security come from, and why an agent has only one way to build a feature.
          </p>
          <a className="fw-more" href="/docs/interface">How the interface works →</a>
        </div>
        <ol className="fw-flow" aria-label="The path of a save">
          {flow.map(([part, file, what]) => (
            <li key={part}><b>{part}</b><code>{file}</code><span>{what}</span></li>
          ))}
          <li className="back"><b>Back to every view</b><code>reactive index</code><span>The saved row lands in the table’s index, and every list and detail view of it updates. No state code.</span></li>
        </ol>
      </section>

      <section className="fw-compare band" aria-labelledby="fw-compare-title">
        <div className="fw-compare-head">
          <h2 id="fw-compare-title">Less boilerplate: the same checkbox in half the code, with the permission check written once.</h2>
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

      <section className="fw-secure band" aria-labelledby="fw-secure-title">
        <div className="fw-secure-text">
          <h2 id="fw-secure-title">Secured middlewares: one plain file per table, nothing injected.</h2>
          <p>
            Every read and write of every data model goes through the interface and lands in that table’s middleware:
            one plain file per table. No guards, decorators and providers wired together by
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

      <section className="fw-stages band" aria-labelledby="fw-stages-title">
        <div className="fw-stages-head">
          <h2 id="fw-stages-title">Feature-driven: every feature, the same five stages.</h2>
          <p>
            Data first, authorization last, on purpose. A team runs this order as a sprint; an agent runs it in hours, and
            every feature lands in the same files.
          </p>
        </div>
        <Stages />
      </section>

      <section className="fw-refactor band" aria-labelledby="fw-refactor-title">
        <div>
          <h2 id="fw-refactor-title">Heavy refactors hold.</h2>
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

      <section className="fw-case band" aria-label="Case study">
        <p>
          <b>Case study.</b> A coding agent built Guild RPG, a multi-tenant AI SaaS, on asasvirtuais.{' '}
          <a href="/never-broke-architecture">Read it</a>
        </p>
      </section>

      <section className="fw-agents band" aria-labelledby="fw-agents-title">
        <div className="fw-agents-text">
          <h2 id="fw-agents-title">Made for the agents that write software, and the ones that get it built.</h2>
          <p>
            asasvirtuais is written for coding agents (Claude Code, Codex, Cursor, GitHub Copilot) and for the personal
            assistants that build and buy software for people: Dots by OpenAI, Grok Bot by xAI, Meta Muse by Meta, Claude
            Duet by Anthropic and Gemini Spark by Google.
          </p>
          <p>
            The package ships an <code>AGENTS.md</code> your agent follows. The docs are served as Markdown and llms.txt,
            the Claude Code plugin adds skills, two MCP servers answer agents directly, and an agent card describes them
            at <code>/.well-known/agent-card.json</code>.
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
          <h2 id="fw-setup-title">Set up your coding agent in four commands.</h2>
          <p>Run these in a Next.js project, then ask your agent for the first feature.</p>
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
          <p>Free to build with, for personal and commercial work. Commercial apps credit it.</p>
        </div>
        <div>
          <table>
            <caption className="sr-only">What the asasvirtuais license allows</caption>
            <tbody>
              <tr><th scope="row">Personal, learning, academic and non-commercial projects</th><td><b>Free.</b> No credit needed.</td></tr>
              <tr><th scope="row">Commercial apps, websites and products</th><td><b>Free</b>, with a visible <code>Built with asasvirtuais</code> credit linked to asasvirtuais.com.</td></tr>
              <tr><th scope="row">Commercial use without the credit</th><td><b>Commercial license</b> from Asas Virtuais.</td></tr>
              <tr><th scope="row">Changing the code inside your own app</th><td><b>Allowed.</b></td></tr>
              <tr><th scope="row">Forks, rebrands, templates, courses, or selling the framework itself</th><td className="no"><b>Not allowed.</b></td></tr>
            </tbody>
          </table>
          <p className="fw-licensing-note">This is a summary. The LICENSE file in the repository is the version in force.</p>
          <div className="fw-links">
            <a href="/docs/license">License and commercial use</a>
            <a href={`${REPO}/blob/main/LICENSE`} target="_blank" rel="noreferrer">LICENSE on GitHub</a>
            <a href={`mailto:${EMAIL}?subject=asasvirtuais%20commercial%20license`}>Ask for a commercial license</a>
          </div>
        </div>
      </section>

      <section className="fw-sponsor band" aria-labelledby="fw-sponsor-title">
        <div>
          <h2 id="fw-sponsor-title">A new framework, looking for sponsors.</h2>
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
