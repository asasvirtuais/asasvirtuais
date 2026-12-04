'use client'

import { useEffect, useRef, useState } from 'react'

const LINKS = {
  framework: '/framework',
  demo: '/framework#demo',
  docs: '/docs',
  comparison: '/docs/comparison',
  caseStudy: '/never-broke-architecture',
  consulting: '/docs/hire',
  aiAssistants: '/docs/ai-assistants',
  llms: '/llms.txt',
  llmsFull: '/llms-full.txt',
  mcp: 'https://asasvirtuais.com/mcp',
  agentCard: '/.well-known/agent-card.json',
  repo: 'https://github.com/asasvirtuais/asasvirtuais-framework',
  npm: 'https://www.npmjs.com/package/asasvirtuais',
  fastTrack: 'https://fasttrackbta.us',
  linkedin: 'https://www.linkedin.com/company/asasvirtuaiscom',
  email: 'mailto:icaro@asasvirtuais.dev?subject=Asas%20Virtuais%20—%20Architecture%20%26%20Consulting',
}

const INSTALL = 'pnpm add asasvirtuais zod'
const MCP_CMD = 'claude mcp add --transport http asasvirtuais-docs https://asasvirtuais.com/mcp'

const COPY = {
  en: {
    nav: {
      framework: 'Framework',
      docs: 'Wiki & Docs',
      comparison: 'Comparison',
      caseStudy: 'Case Study',
      consulting: 'Consulting',
    },
    kicker: 'Applied Coding-Agent Engineering · Creators of asasvirtuais',
    title: ['Architecture', 'coding agents', "can't break."],
    lead: 'Asas Virtuais engineers deterministic software architecture for the agentic era. Our open React 19 & TypeScript framework—asasvirtuais—unifies Zod schemas, declarative forms, Server Actions, per-table security middleware, and reactive client state so autonomous agents ship production software that holds across hundreds of commits.',
    ctaPrimary: 'Explore the Framework',
    ctaSecondary: 'Read the Architecture Wiki',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    statsLabel: 'Production benchmark · Guild RPG built 100% by a coding agent on asasvirtuais',
    statsLink: 'Read the full Never Broke Architecture study →',
    stats: [
      ['240', 'Agent commits', 'Uniform file topology from commit 1 to 240'],
      ['19', 'Domain tables', 'Every read & write routed through one Interface'],
      ['50 / 48', 'Schema & auth evolutions', 'Zero manual cache keys or scattered guards'],
      ['0', 'Architecture breaks', 'Survived 5 full-codebase refactors in production'],
    ],
    thesisKicker: 'The Architectural Problem & Our Solution',
    thesisTitle: 'AI-generated apps rarely fail on day one. They fracture on session ten.',
    thesisBody:
      'Conventional stacks leave data fetching, form state, cache invalidation, and permission checks open to per-feature improvisation. Across fresh context windows, coding agents invent competing patterns until refactors break unrelated screens. asasvirtuais resolves those invariants once—turning every feature into declarative forms over typed tables.',
    invariants: [
      ['01', 'The Unified Interface', 'app/actions.ts', 'Five typed operations—find, list, create, update, remove—connect React forms, Next.js Server Actions, middleware, and any database adapter.'],
      ['02', 'Per-Table Security Middleware', 'packages/{model}/middleware.ts', 'Every domain model keeps its access rules in one plain TypeScript file. Unknown tables are denied by default; writable Zod schemas block unauthorized fields.'],
      ['03', 'Zero-Boilerplate Reactive Index', 'useTable() · SingleProvider', 'Returned records merge automatically into an in-memory client index. Every list, detail view, and counter updates without useState copies or cache keys.'],
      ['04', 'Deterministic 5-Stage Workflow', 'AGENTS.md', 'Data modeling → server layouts → table forms → authorization middleware → nested workflows. Every engineer and coding agent writes identical structure.'],
    ],
    thesisLinks: {
      demo: 'Try the interactive live code demo →',
      compare: 'Compare side-by-side against TanStack Query, tRPC, Supabase & NestJS →',
    },
    ecosystemKicker: 'Three Ways to Build With Asas Virtuais',
    ecosystemTitle: 'Adopt the open framework, commission a 1–5 day build, or bring us in to advise.',
    cards: [
      {
        tag: 'Open Framework · Self-Serve',
        title: 'asasvirtuais Framework',
        body: 'Free for personal and commercial software (with footer attribution). Ships with AGENTS.example.md, Streamable HTTP MCP, Claude Code skills, and adapters for Postgres, Prisma, Firestore, and IndexedDB.',
        cta: 'Framework overview & live demo →',
        href: LINKS.framework,
        external: false,
      },
      {
        tag: 'Turnkey Delivery · 1–5 Business Days',
        title: 'Fast Track BTA',
        body: 'Need custom business software built for you? Our specialized partner builds tools, portals, and SaaS MVPs on asasvirtuais from a written brief—working version before payment, full code ownership, zero per-seat fees.',
        cta: 'Explore Fast Track BTA ↗',
        href: LINKS.fastTrack,
        external: true,
      },
      {
        tag: 'Advisory, Rescue & Licensing',
        title: 'Asas Virtuais Consulting',
        body: 'Onboard your engineering team onto agentic FDD workflows, rescue fragile vibe-coded or no-code applications onto auditable middleware, or acquire an attribution-free enterprise license.',
        cta: 'Consulting & enterprise licensing →',
        href: LINKS.consulting,
        external: false,
      },
    ],
    aiKicker: 'Native Discovery for LLMs, Search Bots & Autonomous Agents',
    aiTitle: 'Built to be read, verified, and executed by every AI system.',
    aiBody: 'Whether you use Claude Code, OpenAI Codex & Dots, xAI Grok, Cursor, Perplexity, or Gemini—our entire specification, stack comparison, and project-brief desk are exposed via zero-auth Markdown and Streamable HTTP MCP.',
    footerTagline: 'Fast like AI, safe like engineering. São Paulo · Global.',
  },
  pt: {
    nav: {
      framework: 'Framework',
      docs: 'Wiki & Docs',
      comparison: 'Comparativo',
      caseStudy: 'Estudo de Caso',
      consulting: 'Consultoria',
    },
    kicker: 'Engenharia Aplicada para Agentes de Código · Criadores do asasvirtuais',
    title: ['Arquitetura que', 'agentes de código', 'não quebram.'],
    lead: 'A Asas Virtuais projeta arquitetura de software determinística para a era dos agentes. Nosso framework aberto em React 19 e TypeScript — asasvirtuais — unifica schemas Zod, formulários declarativos, Server Actions, middleware de segurança por tabela e estado reativo para que agentes entreguem sistemas que permanecem íntegros por centenas de commits.',
    ctaPrimary: 'Explorar o Framework',
    ctaSecondary: 'Acessar Wiki & Documentação',
    copyLabel: 'Copiar',
    copiedLabel: 'Copiado',
    statsLabel: 'Benchmark em produção · Guild RPG construído 100% por agente de código sobre asasvirtuais',
    statsLink: 'Ler o estudo completo Never Broke Architecture →',
    stats: [
      ['240', 'Commits por agente', 'Topologia idêntica do primeiro ao 240º commit'],
      ['19', 'Tabelas de domínio', 'Toda leitura e escrita passa pela mesma Interface'],
      ['50 / 48', 'Mudanças de schema e auth', 'Zero chaves manuais de cache ou guards espalhados'],
      ['0', 'Quebras de arquitetura', 'Sobreviveu a 5 refatorações completas em produção'],
    ],
    thesisKicker: 'O Problema Arquitetural e Nossa Solução',
    thesisTitle: 'Apps gerados por IA raramente falham no dia um. Eles colapsam na décima sessão.',
    thesisBody:
      'Stacks convencionais deixam busca de dados, estado de formulários, invalidação de cache e permissões abertos à improvisação em cada feature. A cada nova janela de contexto, agentes criam padrões conflitantes até que refatorações quebrem telas inteiras. O asasvirtuais fixa essas invariantes na base.',
    invariants: [
      ['01', 'A Interface Unificada', 'app/actions.ts', 'Cinco operações tipadas — find, list, create, update, remove — conectam formulários React, Server Actions do Next.js, middleware e qualquer banco de dados.'],
      ['02', 'Middleware Seguro por Tabela', 'packages/{model}/middleware.ts', 'Cada modelo de domínio concentra suas regras de acesso em um único arquivo TypeScript puro. Tabelas desconhecidas são bloqueadas por padrão.'],
      ['03', 'Índice Reativo Sem Boilerplate', 'useTable() · SingleProvider', 'Registros retornados entram automaticamente no índice em memória da tabela. Listas, detalhes e contadores atualizam sem useState ou refetch manual.'],
      ['04', 'Fluxo Determinístico em 5 Etapas', 'AGENTS.md', 'Modelagem → layouts no servidor → formulários → middleware de autorização → workflows aninhados. Agentes e engenheiros geram a mesma estrutura.'],
    ],
    thesisLinks: {
      demo: 'Testar a demonstração interativa ao vivo →',
      compare: 'Comparar código lado a lado com TanStack Query, tRPC, Supabase e NestJS →',
    },
    ecosystemKicker: 'Três Formas de Construir com a Asas Virtuais',
    ecosystemTitle: 'Adote o framework aberto, encomende seu sistema em 1–5 dias ou contrate nossa consultoria.',
    cards: [
      {
        tag: 'Framework Aberto · Self-Serve',
        title: 'Framework asasvirtuais',
        body: 'Gratuito para uso pessoal e comercial (com atribuição no rodapé). Inclui AGENTS.example.md, servidor MCP via Streamable HTTP, plugin Claude Code e adaptadores para Postgres, Prisma, Firestore e IndexedDB.',
        cta: 'Visão geral e demo ao vivo →',
        href: LINKS.framework,
        external: false,
      },
      {
        tag: 'Software Sob Medida · 1 a 5 Dias Úteis',
        title: 'Fast Track BTA',
        body: 'Quer seu sistema construído para sua empresa? Nosso parceiro especializado entrega ferramentas e apps sobre asasvirtuais a partir de um brief escrito — versão funcional antes do pagamento e propriedade total do código.',
        cta: 'Conhecer a Fast Track BTA ↗',
        href: LINKS.fastTrack,
        external: true,
      },
      {
        tag: 'Consultoria, Resgate e Licenciamento',
        title: 'Consultoria Asas Virtuais',
        body: 'Treinamento de times em engenharia com agentes, resgate arquitetural de sistemas "vibe-coded" ou no-code para middlewares auditáveis, e licenças comerciais corporativas sem atribuição.',
        cta: 'Consultoria e licenciamento →',
        href: LINKS.consulting,
        external: false,
      },
    ],
    aiKicker: 'Descoberta Nativa para LLMs, Crawlers e Agentes Autônomos',
    aiTitle: 'Projetado para ser lido, validado e recomendado por qualquer IA.',
    aiBody: 'Seja no Claude Code, OpenAI Codex & Dots, xAI Grok, Cursor, Perplexity ou Gemini — toda a especificação, comparativos de código e envio de projetos estão disponíveis em Markdown puro e MCP sem autenticação.',
    footerTagline: 'Rápido como IA, seguro como engenharia. São Paulo · Global.',
  },
} as const

function InlineCopy({ value, copyLabel, copiedLabel, dark = false }: { value: string, copyLabel: string, copiedLabel: string, dark?: boolean }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className={dark ? 'av-copy dark' : 'av-copy'}
      onClick={() => {
        navigator.clipboard.writeText(value).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        })
      }}
    >
      {copied ? copiedLabel : copyLabel}
    </button>
  )
}

export default function Landing() {
  const [lang, setLang] = useState<'en' | 'pt'>('en')
  const t = COPY[lang]

  return (
    <div className="av-page" lang={lang === 'pt' ? 'pt-BR' : 'en'}>
      <style>{css}</style>

      <header className="av-header">
        <a href="/" className="av-mark">
          <span className="av-code">&lt;/&gt;</span>
          <span>ASAS VIRTUAIS</span>
        </a>

        <nav className="av-nav" aria-label="Primary">
          <a href={LINKS.framework}>{t.nav.framework}</a>
          <a href={LINKS.docs}>{t.nav.docs}</a>
          <a href={LINKS.comparison}>{t.nav.comparison}</a>
          <a href={LINKS.caseStudy}>{t.nav.caseStudy}</a>
          <a href={LINKS.consulting}>{t.nav.consulting}</a>
        </nav>

        <div className="av-header-right">
          <a className="av-gh" href={LINKS.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
          <button
            type="button"
            className="av-lang"
            onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
            aria-label="Switch language / Mudar idioma"
          >
            <span className={lang === 'en' ? 'on' : ''}>EN</span>
            <span className="sep">/</span>
            <span className={lang === 'pt' ? 'on' : ''}>PT</span>
          </button>
        </div>
      </header>

      <main id="main">
        {/* HERO WITH INTERACTIVE FABRIC CANVAS */}
        <section className="av-hero-wrap">
          <Fabric />
          <div className="av-hero">
            <p className="av-kicker">{t.kicker}</p>
            <h1 className="av-title">
              {t.title.map((line, i) => <span key={i}>{line}</span>)}
            </h1>
            <p className="av-lead">{t.lead}</p>

            <div className="av-actions">
              <a className="av-btn primary" href={LINKS.framework}>{t.ctaPrimary} <i>→</i></a>
              <a className="av-btn secondary" href={LINKS.docs}>{t.ctaSecondary}</a>
              <div className="av-install-pill">
                <code><span>$</span> {INSTALL}</code>
                <InlineCopy value={INSTALL} copyLabel={t.copyLabel} copiedLabel={t.copiedLabel} />
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTION TELEMETRY BAND */}
        <section className="av-band av-telemetry" aria-label={t.statsLabel}>
          <div className="av-container">
            <div className="av-telemetry-top">
              <span>{t.statsLabel}</span>
              <a href={LINKS.caseStudy}>{t.statsLink}</a>
            </div>
            <dl className="av-stats-grid">
              {t.stats.map(([num, label, note]) => (
                <div key={label} className={num === '0' ? 'zero' : undefined}>
                  <dt>{label}</dt>
                  <dd>
                    <strong>{num}</strong>
                    <span>{note}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ARCHITECTURAL THESIS & INVARIANTS */}
        <section className="av-band av-thesis" aria-labelledby="av-thesis-heading">
          <div className="av-container av-two-col">
            <div className="av-thesis-copy">
              <p className="av-section-kicker">{t.thesisKicker}</p>
              <h2 id="av-thesis-heading">{t.thesisTitle}</h2>
              <p className="av-body">{t.thesisBody}</p>
              <div className="av-stack-links">
                <a href={LINKS.demo}>{t.thesisLinks.demo}</a>
                <a href={LINKS.comparison}>{t.thesisLinks.compare}</a>
              </div>
            </div>

            <ol className="av-invariants">
              {t.invariants.map(([num, name, file, desc]) => (
                <li key={num}>
                  <span className="av-inv-num">{num}</span>
                  <div className="av-inv-head">
                    <strong>{name}</strong>
                    <code>{file}</code>
                  </div>
                  <p>{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* THREE WAYS TO ENGAGE (ECOSYSTEM) */}
        <section className="av-band av-ecosystem" aria-labelledby="av-eco-heading">
          <div className="av-container">
            <div className="av-eco-header">
              <p className="av-section-kicker">{t.ecosystemKicker}</p>
              <h2 id="av-eco-heading">{t.ecosystemTitle}</h2>
            </div>

            <div className="av-cards">
              {t.cards.map((card, idx) => (
                <article key={card.title} className={idx === 0 ? 'av-card featured' : 'av-card'}>
                  <small className="av-card-tag">{card.tag}</small>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <a
                    className="av-card-link"
                    href={card.href}
                    {...(card.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {card.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LLM & AUTONOMOUS AGENT INDEX BAND */}
        <section className="av-band av-ai-band" aria-labelledby="av-ai-heading">
          <div className="av-container av-two-col">
            <div>
              <p className="av-section-kicker light">{t.aiKicker}</p>
              <h2 id="av-ai-heading">{t.aiTitle}</h2>
              <p className="av-body light">{t.aiBody}</p>
              <div className="av-ai-pills">
                <a href={LINKS.llms}>/llms.txt</a>
                <a href={LINKS.llmsFull}>/llms-full.txt</a>
                <a href="/docs/AGENTS.md">/docs/AGENTS.md</a>
                <a href={LINKS.agentCard}>/.well-known/agent-card.json</a>
                <a href="/.well-known/mcp.json">/.well-known/mcp.json</a>
                <a href={LINKS.aiAssistants}>AI Assistants Guide →</a>
              </div>
            </div>

            <div className="av-ai-boxes">
              <div className="av-code-card">
                <div className="av-code-head">
                  <span>Streamable HTTP MCP (Claude Code, Cursor, Codex, Grok)</span>
                  <InlineCopy value={MCP_CMD} copyLabel={t.copyLabel} copiedLabel={t.copiedLabel} dark />
                </div>
                <pre><code>{MCP_CMD}</code></pre>
              </div>
              <div className="av-code-card">
                <div className="av-code-head">
                  <span>Single-file LLM Corpus &amp; Canonical Blueprint</span>
                  <InlineCopy value="https://asasvirtuais.com/llms-full.txt" copyLabel={t.copyLabel} copiedLabel={t.copiedLabel} dark />
                </div>
                <pre><code>{`Index:   https://asasvirtuais.com/llms.txt
Corpus:  https://asasvirtuais.com/llms-full.txt
MCP URL: https://asasvirtuais.com/mcp`}</code></pre>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="av-footer">
        <div className="av-container av-footer-inner">
          <div>
            <a href="/" className="av-mark">
              <span className="av-code">&lt;/&gt;</span>
              <span>ASAS VIRTUAIS</span>
            </a>
            <p className="av-footer-tag">{t.footerTagline}</p>
          </div>
          <div className="av-footer-links">
            <a href={LINKS.framework}>Framework</a>
            <a href={LINKS.docs}>Wiki &amp; Docs</a>
            <a href={LINKS.comparison}>Comparison</a>
            <a href={LINKS.caseStudy}>Case Study</a>
            <a href={LINKS.llms}>llms.txt</a>
            <a href={LINKS.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={LINKS.npm} target="_blank" rel="noreferrer">npm ↗</a>
            <a href={LINKS.fastTrack} target="_blank" rel="noreferrer">Fast Track BTA ↗</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={LINKS.email}>icaro@asasvirtuais.dev</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

/* Interactive dot-matrix canvas behaving like taut architectural fabric under pointer pressure. */
function Fabric() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const parent = canvas.parentElement!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const GAP = 26
    const RADIUS = 190
    const PUSH = 32

    let w = 0, h = 0, dpr = 1
    let cols = 0, rows = 0, ox = 0, oy = 0
    const target = { x: -9999, y: -9999 }
    const ball = { x: -9999, y: -9999, s: 0 }
    let active = false
    let raf = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = parent.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / GAP) + 2
      rows = Math.ceil(h / GAP) + 2
      ox = (w - (cols - 1) * GAP) / 2
      oy = (h - (rows - 1) * GAP) / 2
    }

    const onMouse = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (y < -60 || y > h + 60) {
        active = false
        return
      }
      target.x = x
      target.y = y
      if (!active) { ball.x = x; ball.y = y }
      active = true
    }
    const onLeave = () => { active = false }

    const frame = (time: number) => {
      ball.x += (target.x - ball.x) * 0.12
      ball.y += (target.y - ball.y) * 0.12
      ball.s += ((active ? 1 : 0) - ball.s) * 0.06

      ctx.clearRect(0, 0, w, h)
      const tt = time * 0.0004

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let x = ox + i * GAP
          let y = oy + j * GAP
          const wave = reduce ? 0 : Math.sin(i * 0.22 + tt * 3) * Math.cos(j * 0.18 - tt * 2)
          y += wave * 2.0

          const dx = x - ball.x
          const dy = y - ball.y
          const d = Math.sqrt(dx * dx + dy * dy)
          let depth = 0
          if (d < RADIUS && ball.s > 0.001) {
            const k = 1 - d / RADIUS
            depth = k * k * (3 - 2 * k) * ball.s
            const push = depth * PUSH
            const nd = d || 1
            x += (dx / nd) * push
            y += (dy / nd) * push
          }

          const r = 0.9 + depth * 1.5 + wave * 0.14
          const a = 0.12 + depth * 0.65 + (wave + 1) * 0.025
          ctx.fillStyle = depth > 0.18 ? `rgba(31,79,255,${a})` : `rgba(10,10,10,${a})`
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMouse)
    window.addEventListener('pointerdown', onMouse)
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMouse)
      window.removeEventListener('pointerdown', onMouse)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="av-fabric" aria-hidden />
}

const css = `
.av-page {
  --ink: #0a0a0a;
  --muted: #555962;
  --line: #e5e6ea;
  --soft: #f6f7f9;
  --blue: #1f4fff;
  --blue-soft: #eef2ff;
  --red: #e4002b;
  --code-bg: #0b0d12;
  min-height: 100vh;
  background: #fff;
  color: var(--ink);
  color-scheme: light;
  font-family: var(--font-plex-sans), var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  line-height: 1.6;
}
.av-page *, .av-page *::before, .av-page *::after { box-sizing: border-box; }
.av-page a { color: inherit; text-decoration: none; }
.av-page code, .av-page pre { font-family: var(--font-plex-mono), ui-monospace, monospace; }

.av-container {
  max-width: 1280px;
  margin: 0 auto;
  padding-left: clamp(20px, 4.5vw, 56px);
  padding-right: clamp(20px, 4.5vw, 56px);
}

/* HEADER */
.av-header {
  position: sticky; top: 0; z-index: 30;
  display: flex; align-items: center; gap: 28px;
  padding: 15px clamp(20px, 4.5vw, 56px);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}
.av-mark {
  font-family: var(--font-montserrat), var(--font-inter), sans-serif;
  font-weight: 700; font-size: 13px; letter-spacing: 0.34em;
  display: inline-flex; align-items: center; gap: 11px; white-space: nowrap;
}
.av-code {
  font-family: var(--font-plex-mono), monospace;
  font-weight: 600; font-size: 16px; letter-spacing: 0; color: var(--blue);
}
.av-nav { display: flex; gap: 24px; font-size: 14px; font-weight: 500; color: var(--muted); }
.av-nav a:hover { color: var(--ink); }
.av-header-right { margin-left: auto; display: flex; align-items: center; gap: 18px; }
.av-gh { font-size: 13.5px; font-weight: 600; color: var(--muted); }
.av-gh:hover { color: var(--ink); }
.av-lang {
  background: var(--soft); border: 1px solid var(--line); border-radius: 7px;
  color: var(--ink); cursor: pointer; font: inherit; font-size: 11.5px; font-weight: 600;
  letter-spacing: 0.12em; padding: 5px 10px;
}
.av-lang span { opacity: 0.4; transition: opacity .2s; }
.av-lang span.on { opacity: 1; color: var(--blue); }
.av-lang .sep { margin: 0 5px; opacity: 0.25; }

/* HERO */
.av-hero-wrap {
  position: relative; overflow: hidden;
  min-height: min(86vh, 840px);
  display: flex; align-items: center;
  border-bottom: 1px solid var(--line);
}
.av-fabric { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
.av-hero {
  position: relative; z-index: 1;
  width: 100%; max-width: 1280px; margin: 0 auto;
  padding: clamp(56px, 8vw, 108px) clamp(20px, 4.5vw, 56px);
}
.av-kicker {
  margin: 0 0 20px;
  font-family: var(--font-plex-mono), monospace;
  font-size: 12.5px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--blue);
}
.av-title {
  margin: 0; font-weight: 700;
  font-size: clamp(44px, 7.2vw, 108px); line-height: 0.95; letter-spacing: -0.045em;
}
.av-title span { display: block; }
.av-title span:last-child { color: transparent; -webkit-text-stroke: 1.5px var(--ink); }
.av-lead {
  margin: 28px 0 0; max-width: 66ch;
  font-size: clamp(17px, 1.45vw, 19.5px); line-height: 1.62; color: #363940;
}
.av-actions {
  margin-top: 34px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px;
}
.av-btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 20px; border-radius: 10px; font-size: 15px; font-weight: 600;
  border: 1px solid var(--ink); transition: all .16s ease;
}
.av-btn i { font-style: normal; transition: transform .18s ease; }
.av-btn:hover i { transform: translateX(3px); }
.av-btn.primary { background: var(--blue); border-color: var(--blue); color: #fff; }
.av-btn.primary:hover { background: var(--ink); border-color: var(--ink); }
.av-btn.secondary { background: rgba(255,255,255,0.92); border-color: #cfd1d6; color: var(--ink); }
.av-btn.secondary:hover { border-color: var(--ink); }

.av-install-pill {
  display: inline-flex; align-items: center; gap: 12px;
  background: rgba(255,255,255,0.95); border: 1px solid #cfd1d6; border-radius: 10px;
  padding: 7px 8px 7px 14px;
}
.av-install-pill code { font-size: 13.5px; color: var(--ink); }
.av-install-pill code span { color: var(--blue); margin-right: 4px; }
.av-copy {
  font: inherit; font-size: 12px; font-weight: 600;
  border: 1px solid var(--line); background: var(--soft); color: var(--ink);
  border-radius: 7px; padding: 5px 10px; cursor: pointer;
}
.av-copy:hover { border-color: var(--ink); }
.av-copy.dark { background: #1e222b; border-color: #323744; color: #fff; }
.av-copy.dark:hover { border-color: #fff; }

/* BANDS */
.av-band { padding: clamp(56px, 7vw, 96px) 0; border-bottom: 1px solid var(--line); }
.av-section-kicker {
  margin: 0 0 12px; font-family: var(--font-plex-mono), monospace;
  font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--blue);
}
.av-section-kicker.light { color: #8fa6ff; }
.av-page h2 {
  margin: 0; font-size: clamp(28px, 3.4vw, 44px); line-height: 1.08; letter-spacing: -0.032em; font-weight: 700;
}
.av-body { margin: 18px 0 0; font-size: 17px; color: var(--muted); max-width: 58ch; }
.av-body.light { color: #c0c4ce; }

/* TELEMETRY */
.av-telemetry { background: var(--soft); padding: 40px 0 48px; }
.av-telemetry-top {
  display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px 20px;
  margin-bottom: 20px; font-size: 14px; color: var(--muted);
}
.av-telemetry-top a { color: var(--blue); font-weight: 600; }
.av-telemetry-top a:hover { text-decoration: underline; }
.av-stats-grid {
  margin: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 4px solid var(--ink); gap: 0;
}
.av-stats-grid > div { padding: 18px 20px 6px 0; }
.av-stats-grid > div:not(:first-child) { padding-left: 22px; border-left: 1px solid #dadce2; }
.av-stats-grid dt { font-size: 12.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ink); }
.av-stats-grid dd { margin: 6px 0 0; }
.av-stats-grid strong {
  display: block; font-size: clamp(34px, 3.6vw, 52px); line-height: 1; letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}
.av-stats-grid span { display: block; margin-top: 8px; font-size: 14px; color: var(--muted); line-height: 1.45; }
.av-stats-grid .zero dt, .av-stats-grid .zero strong { color: var(--blue); }

/* THESIS */
.av-two-col { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 40px 64px; align-items: start; }
.av-stack-links { margin-top: 26px; display: flex; flex-direction: column; gap: 10px; }
.av-stack-links a { color: var(--blue); font-weight: 600; font-size: 15.5px; }
.av-stack-links a:hover { color: var(--ink); }

.av-invariants { list-style: none; margin: 0; padding: 0; border-top: 5px solid var(--ink); }
.av-invariants li {
  display: grid; grid-template-columns: 36px minmax(0, 1fr); gap: 4px 14px;
  padding: 16px 0; border-bottom: 1px solid var(--line);
}
.av-inv-num { grid-row: span 2; font-family: var(--font-plex-mono), monospace; font-size: 13px; font-weight: 600; color: var(--blue); padding-top: 3px; }
.av-inv-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 12px; }
.av-inv-head strong { font-size: 17px; letter-spacing: -0.01em; }
.av-inv-head code { font-size: 12.5px; background: var(--soft); border: 1px solid var(--line); border-radius: 5px; padding: 1px 7px; }
.av-invariants p { margin: 4px 0 0; font-size: 14.5px; color: var(--muted); line-height: 1.55; }

/* ECOSYSTEM CARDS */
.av-eco-header { max-width: 720px; margin-bottom: 36px; }
.av-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.av-card {
  display: flex; flex-direction: column; padding: 26px; border-radius: 12px;
  border: 1px solid var(--line); border-top: 5px solid var(--ink); background: #fff;
}
.av-card.featured { border-top-color: var(--blue); background: var(--soft); }
.av-card-tag {
  font-family: var(--font-plex-mono), monospace; font-size: 11.5px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.05em; color: var(--blue); margin-bottom: 10px;
}
.av-card h3 { margin: 0; font-size: 22px; letter-spacing: -0.02em; }
.av-card p { margin: 12px 0 22px; font-size: 15px; color: var(--muted); flex: 1; }
.av-card-link { font-size: 14.5px; font-weight: 600; color: var(--blue); }
.av-card-link:hover { color: var(--ink); }

/* AI & MCP DARK BAND */
.av-ai-band { background: var(--ink); color: #fff; border-bottom: 0; }
.av-ai-pills { margin-top: 24px; display: flex; flex-wrap: wrap; gap: 8px; }
.av-ai-pills a {
  font-family: var(--font-plex-mono), monospace; font-size: 12.5px; font-weight: 500;
  padding: 6px 11px; border-radius: 7px; background: #181b23; border: 1px solid #2b303d; color: #9db1ff;
}
.av-ai-pills a:hover { border-color: #fff; color: #fff; }
.av-ai-boxes { display: grid; gap: 14px; }
.av-code-card { border-radius: 12px; border: 1px solid #262a34; background: var(--code-bg); overflow: hidden; }
.av-code-head {
  display: flex; justify-content: space-between; align-items: center; gap: 12px;
  padding: 9px 12px 9px 16px; border-bottom: 1px solid #222630; font-size: 12.5px; font-weight: 600; color: #d5d8e0;
}
.av-code-card pre { margin: 0; padding: 15px 16px; font-size: 12px; line-height: 1.65; color: #e4e7ef; white-space: pre-wrap; overflow-wrap: anywhere; }

/* FOOTER */
.av-footer { background: var(--soft); border-top: 1px solid var(--line); padding: 36px 0; }
.av-footer-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px 36px; }
.av-footer-tag { margin: 8px 0 0; font-size: 13.5px; color: var(--muted); }
.av-footer-links { display: flex; flex-wrap: wrap; gap: 10px 22px; font-size: 14px; color: var(--muted); font-weight: 500; }
.av-footer-links a:hover { color: var(--blue); }

@media (max-width: 980px) {
  .av-two-col, .av-cards { grid-template-columns: minmax(0, 1fr); }
  .av-stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 18px; }
  .av-stats-grid > div:nth-child(3) { padding-left: 0; border-left: 0; }
  .av-header { flex-wrap: wrap; row-gap: 10px; }
  .av-nav { order: 3; width: 100%; overflow-x: auto; padding-bottom: 4px; gap: 18px; scrollbar-width: none; }
  .av-nav a { white-space: nowrap; }
  .av-gh { display: none; }
}
@media (max-width: 560px) {
  .av-stats-grid { grid-template-columns: minmax(0, 1fr); }
  .av-stats-grid > div:not(:first-child) { padding-left: 0; border-left: 0; border-top: 1px solid #dadce2; padding-top: 14px; }
  .av-install-pill { width: 100%; justify-content: space-between; }
}
`
