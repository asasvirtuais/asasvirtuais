import { REPO, COFFEE, LINKEDIN, EMAIL, FAST_TRACK } from '@/lib/docs'

export function SiteFooter() {
  return (
    <footer className="sx-footer">
      <div className="sx-footer-grid">
        <div>
          <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
          <p>Software engineering consultancy and creator of the asasvirtuais framework.</p>
        </div>
        <div>
          <h4>Framework</h4>
          <a href="/framework">Overview</a>
          <a href="/docs/getting-started">Getting started</a>
          <a href="/docs">Docs</a>
          <a href="/docs/comparison">Comparison</a>
          <a href={REPO}>GitHub</a>
          <a href="https://www.npmjs.com/package/asasvirtuais">npm</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="/">Asas Virtuais</a>
          <a href="/never-broke-architecture">Never Broke Architecture</a>
          <a href="/discover-while-building-it">Discover While Building It</a>
          <a href="/#consulting">Consulting</a>
          <a href={FAST_TRACK}>Fast Track BTA</a>
          <a href="/docs/license">License</a>
          <a href={LINKEDIN}>LinkedIn</a>
        </div>
        <div>
          <h4>Support</h4>
          <a href="/docs/support">Become a sponsor</a>
          <a href={COFFEE}>Buy me a coffee</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <div>
          <h4>For AI</h4>
          <a href="/docs/ai-assistants">For AI assistants</a>
          <a href="/llms.txt">llms.txt</a>
          <a href="/llms-full.txt">llms-full.txt</a>
          <a href="/docs/AGENTS.md">AGENTS.md</a>
          <a href="/docs/coding-agents">MCP server</a>
        </div>
      </div>
      <p className="sx-legal">© {new Date().getFullYear()} Asas Virtuais. asasvirtuais is free for personal and commercial software under the Asas Virtuais Attribution License 1.0.</p>
    </footer>
  )
}
