import { REPO, COFFEE, LINKEDIN, EMAIL, FAST_TRACK } from '@/lib/docs'

export function SiteFooter() {
  return (
    <footer className="sx-footer">
      <div className="sx-footer-grid">
        <div>
          <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
          <p>Applied coding-agent engineering consultancy &amp; creator of asasvirtuais—deterministic React and TypeScript architecture built to hold at scale.</p>
        </div>
        <div>
          <h4>Framework</h4>
          <a href="/framework">Overview &amp; Live Demo</a>
          <a href="/docs/getting-started">Getting started</a>
          <a href="/docs">Wiki &amp; Docs</a>
          <a href="/docs/comparison">Stack comparison</a>
          <a href={REPO} target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.npmjs.com/package/asasvirtuais" target="_blank" rel="noreferrer">npm package</a>
        </div>
        <div>
          <h4>Company &amp; Builds</h4>
          <a href="/">Asas Virtuais</a>
          <a href="/never-broke-architecture">Case study (240 commits)</a>
          <a href="/docs/hire">Architecture consulting</a>
          <a href={FAST_TRACK} target="_blank" rel="noreferrer">Fast Track BTA (1–5 day apps)</a>
          <a href="/docs/license">Commercial licensing</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <div>
          <h4>Ecosystem</h4>
          <a href="/docs/support">Corporate sponsorship</a>
          <a href={COFFEE} target="_blank" rel="noreferrer">Buy me a coffee</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <div>
          <h4>AI &amp; Agent Index</h4>
          <a href="/docs/ai-assistants">AI assistants guide</a>
          <a href="/llms.txt">llms.txt</a>
          <a href="/llms-full.txt">llms-full.txt</a>
          <a href="/docs/AGENTS.md">AGENTS.md</a>
          <a href="/mcp">MCP server (/mcp)</a>
          <a href="/.well-known/agent-card.json">agent-card.json</a>
        </div>
      </div>
      <p className="sx-legal">© {new Date().getFullYear()} Asas Virtuais. asasvirtuais is free for personal and commercial software under the Asas Virtuais Attribution License 1.0.</p>
    </footer>
  )
}
