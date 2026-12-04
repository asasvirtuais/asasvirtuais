import type { NextConfig } from 'next'

const dev = [{ type: 'host' as const, value: '(www\\.)?asasvirtuais\\.dev' }]

const nextConfig: NextConfig = {
  // asasvirtuais ships TypeScript source (the live demo on /framework runs the real framework).
  transpilePackages: ['asasvirtuais'],
  async redirects() {
    return [
      { source: '/guild-rpg', destination: '/never-broke-architecture', permanent: true },
      { source: '/docs/crud', destination: '/docs/interface', permanent: true },
      { source: '/docs/crud.md', destination: '/docs/interface.md', permanent: true },
      // The framework, its docs and the case study live on asasvirtuais.com, the company site.
      ...['/never-broke-architecture', '/framework', '/docs', '/docs/:path*', '/llms.txt', '/llms-full.txt'].map(source => ({
        source, has: dev, destination: `https://asasvirtuais.com${source}`, permanent: true,
      })),
    ]
  },
  async headers() {
    return [
      { source: '/brand/:path*', headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }] },
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        // asasvirtuais.dev keeps the old full site at its root; asasvirtuais.com gets the minimal landing.
        { source: '/', has: dev, destination: '/servicos' },
        // Every doc as Markdown, for language models: /docs/forms.md
        { source: '/docs/:slug.md', destination: '/docs-md/:slug' },
      ],
    }
  },
}

export default nextConfig
