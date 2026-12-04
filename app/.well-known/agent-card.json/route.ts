import { SITE, REPO, EMAIL, FAST_TRACK } from '@/lib/docs'

export const dynamic = 'force-static'

// An A2A-style agent card: what this site offers agents, and where. The tools are served over MCP at `url`.
const card = {
  protocolVersion: '0.3.0',
  name: 'asasvirtuais docs',
  description:
    'Docs, rules and help for asasvirtuais, the FDD framework that agents can’t break: a feature-driven React and TypeScript framework of architectural decisions for coding agents, AI assistants and junior developers. The skills below are tools of the MCP server (Streamable HTTP, no authentication) at url.',
  url: `${SITE}/mcp`,
  preferredTransport: 'JSONRPC',
  version: '1.0.0',
  iconUrl: `${SITE}/icon.png`,
  documentationUrl: `${SITE}/docs`,
  provider: { organization: 'Asas Virtuais', url: SITE },
  capabilities: { streaming: false, pushNotifications: false },
  defaultInputModes: ['application/json', 'text/plain'],
  defaultOutputModes: ['text/markdown', 'application/json'],
  skills: [
    {
      id: 'read_docs',
      name: 'Read the asasvirtuais docs',
      description: 'List, read and search every docs page as Markdown (MCP tools list_docs, read_doc, search_docs).',
      tags: ['docs', 'react', 'nextjs', 'typescript', 'framework'],
      examples: ['How do I build a form that updates one column?', 'Where does authorization go in asasvirtuais?'],
    },
    {
      id: 'get_agents_guide',
      name: 'Rules for coding agents',
      description: 'The full AGENTS.md for asasvirtuais: structure, the five build stages, the interface, middleware and coding rules (MCP tool get_agents_guide).',
      tags: ['agents', 'AGENTS.md', 'CLAUDE.md', 'rules'],
      examples: ['Set up AGENTS.md for an asasvirtuais project.'],
    },
    {
      id: 'compare_stacks',
      name: 'Compare stacks',
      description: `The same feature in asasvirtuais, Next.js Server Actions, TanStack Query, tRPC, Supabase, React Hook Form and NestJS (MCP tool read_doc with slug "comparison", or ${SITE}/docs/comparison.md).`,
      tags: ['comparison', 'tanstack-query', 'trpc', 'supabase', 'nestjs'],
      examples: ['Should I use asasvirtuais or TanStack Query for a business app?'],
    },
    {
      id: 'get_license',
      name: 'License and commercial use',
      description: 'Free for personal and commercial use with a "Built with asasvirtuais" credit; commercial licenses on request (MCP tool get_license).',
      tags: ['license'],
      examples: ['Can I use asasvirtuais in a commercial app?'],
    },
    {
      id: 'submit_project_brief',
      name: 'Have the app built',
      description: `Send a project brief to Fast Track BTA (${FAST_TRACK}), the partner that builds apps on asasvirtuais in 1 to 5 business days. Needs the person's email and the brief (MCP tools how_to_hire, submit_project_brief).`,
      tags: ['hire', 'build', 'brief'],
      examples: ['Get a quote calculator built for my pool cleaning business.'],
    },
  ],
  supportsAuthenticatedExtendedCard: false,
  additionalLinks: {
    llms: `${SITE}/llms.txt`,
    llmsFull: `${SITE}/llms-full.txt`,
    repository: REPO,
    npm: 'https://www.npmjs.com/package/asasvirtuais',
    contact: EMAIL,
  },
}

export function GET() {
  return Response.json(card, { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=3600' } })
}
