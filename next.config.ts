import type { NextConfig } from 'next'

const dev = [{ type: 'host' as const, value: '(www\\.)?asasvirtuais\\.dev' }]

const nextConfig: NextConfig = {
  // asasvirtuais ships TypeScript source (the live demo on /framework runs the real framework).
  transpilePackages: ['asasvirtuais'],
  async redirects() {
    return [
      { source: '/soberania', destination: 'https://asasvirtuais.com/#consulting', permanent: true },
      { source: '/mvp-in-10-days', destination: 'https://asasvirtuais.com/#consulting', permanent: true },
      // Old and short names for the Quick Roleplays case study.
      { source: '/discovery-is-engineering', destination: '/discover-while-building-it', permanent: true },
      { source: '/discover-while-building', destination: '/discover-while-building-it', permanent: true },
      { source: '/guild-rpg', destination: '/never-broke-architecture', permanent: true },
      { source: '/docs/crud', destination: '/docs/interface', permanent: true },
      { source: '/docs/crud.md', destination: '/docs/interface.md', permanent: true },
      { source: '/docs/case-study', destination: '/never-broke-architecture', permanent: true },
      { source: '/docs/case-study.md', destination: '/never-broke-architecture', permanent: true },
      { source: '/llm.txt', destination: '/llms.txt', permanent: true },
      { source: '/.well-known/llms.txt', destination: '/llms.txt', permanent: true },
      { source: '/wiki', destination: '/docs', permanent: true },
      { source: '/wiki/:path*', destination: '/docs/:path*', permanent: true },
      // The framework, its docs and the case study live on asasvirtuais.com, the company site.
      ...[
        '/never-broke-architecture', '/discover-while-building-it',
        '/framework', '/industria', '/cartorios', '/rescue', '/resgate',
        '/docs',
        '/docs/:path*',
        '/wiki',
        '/wiki/:path*',
        '/llm.txt',
        '/llms.txt',
        '/llms-full.txt',
        '/mcp',
        '/explore-asasvirtuais.txt',
        '/explore-asasvirtuais.zip',
        '/explore-asasvirtuais-skill.zip',
        '/.well-known/:path*',
      ].map(source => ({
        source, has: dev, destination: `https://asasvirtuais.com${source}`, permanent: true,
      })),
    ]
  },
  async headers() {
    const securityAndDiscovery = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
      {
        key: 'Link',
        value: [
          '<https://asasvirtuais.com/llms.txt>; rel="llms-txt"; type="text/plain"',
          '<https://asasvirtuais.com/llms-full.txt>; rel="alternate"; type="text/plain"; title="Complete LLM Documentation"',
          '<https://asasvirtuais.com/.well-known/agent-card.json>; rel="service-desc"; type="application/json"',
          '<https://asasvirtuais.com/.well-known/mcp.json>; rel="mcp"; type="application/json"',
        ].join(', '),
      },
    ]
    return [
      { source: '/:path*', headers: securityAndDiscovery },
      { source: '/brand/:path*', headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }] },
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        // asasvirtuais.dev keeps the personal site at its root; asasvirtuais.com gets the flagship site.
        { source: '/robots.txt', has: dev, destination: '/servicos/robots.txt' },
        { source: '/sitemap.xml', has: dev, destination: '/servicos/sitemap.xml' },
        { source: '/', has: dev, destination: '/servicos' },
        // Every doc as Markdown, for language models: /docs/forms.md
        { source: '/docs/:slug.md', destination: '/docs-md/:slug' },
      ],
    }
  },
}

export default nextConfig
