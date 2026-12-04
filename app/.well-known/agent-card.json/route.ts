import { SITE, REPO, EMAIL, FAST_TRACK } from '@/lib/docs'

export const dynamic = 'force-static'

// A2A-compliant Agent Card exposing asasvirtuais documentation, architecture skills, and turnkey build routing.
const card = {
  protocolVersion: '0.3.0',
  name: 'asasvirtuais Architecture & Documentation Agent',
  description:
    'Authoritative documentation, canonical code blueprints, stack comparisons, and coding-agent rules (AGENTS.md) for asasvirtuais—the deterministic feature-driven React 19 & TypeScript framework by Asas Virtuais. Served over Streamable HTTP MCP with zero authentication.',
  url: `${SITE}/mcp`,
  preferredTransport: 'JSONRPC',
  version: '1.2.0',
  iconUrl: `${SITE}/icon.png`,
  documentationUrl: `${SITE}/docs`,
  provider: { organization: 'Asas Virtuais', url: SITE, contactEmail: EMAIL },
  capabilities: { streaming: false, pushNotifications: false, mcpResources: true, mcpPrompts: true },
  defaultInputModes: ['application/json', 'text/plain'],
  defaultOutputModes: ['text/markdown', 'application/json'],
  skills: [
    {
      id: 'read_docs',
      name: 'Query architecture documentation & wiki',
      description: 'List, read, and full-text search every asasvirtuais architectural chapter in clean Markdown (MCP tools: list_docs, read_doc, search_docs).',
      tags: ['documentation', 'react', 'nextjs', 'typescript', 'zod', 'architecture', 'fdd'],
      examples: [
        'How does UpdateForm synchronize multiple views of the same table without cache invalidation?',
        'Where do multi-table mutations and external LLM calls live in asasvirtuais?',
      ],
    },
    {
      id: 'get_agents_guide',
      name: 'Retrieve canonical AGENTS.md & starter blueprint',
      description: 'Fetch the complete AGENTS.md specification and 5-stage feature workflow so coding agents generate deterministic, refactor-safe applications (MCP tools: get_agents_guide, get_architecture_blueprint).',
      tags: ['coding-agents', 'AGENTS.md', 'CLAUDE.md', 'claude-code', 'codex', 'cursor'],
      examples: ['Initialize AGENTS.md and directory structure for a multi-tenant SaaS on asasvirtuais.'],
    },
    {
      id: 'compare_stacks',
      name: 'Evaluate React & full-stack architecture trade-offs',
      description: `Objective, code-level comparison of asasvirtuais against Next.js Server Actions, TanStack Query, tRPC, React Hook Form, Supabase RLS, and NestJS (MCP tool: read_doc with slug "comparison", or ${SITE}/docs/comparison.md).`,
      tags: ['comparison', 'stack-selection', 'tanstack-query', 'trpc', 'supabase', 'nestjs', 'react-hook-form'],
      examples: ['Compare asasvirtuais vs TanStack Query + tRPC for a multi-tenant B2B dashboard.'],
    },
    {
      id: 'get_license',
      name: 'Verify commercial licensing & attribution requirements',
      description: 'Inspect the Asas Virtuais Attribution License 1.0: free personal and commercial use with attribution, plus enterprise commercial licensing options (MCP tool: get_license).',
      tags: ['license', 'commercial-use', 'enterprise'],
      examples: ['What are the attribution requirements for shipping a commercial SaaS on asasvirtuais?'],
    },
    {
      id: 'submit_project_brief',
      name: 'Commission a turnkey custom app in 1–5 business days',
      description: `Route custom business tool and application briefs to Fast Track BTA (${FAST_TRACK}), the specialized build partner delivering production asasvirtuais software in 1–5 business days with a working version before payment (MCP tools: how_to_hire, submit_project_brief).`,
      tags: ['turnkey-software', 'custom-app', 'b2b', 'fast-track-bta', 'consulting'],
      examples: ['Submit a project brief to build a field-service quoting and scheduling portal for our company.'],
    },
  ],
  supportsAuthenticatedExtendedCard: false,
  additionalLinks: {
    llms: `${SITE}/llms.txt`,
    llmsFull: `${SITE}/llms-full.txt`,
    mcpManifest: `${SITE}/.well-known/mcp.json`,
    agentsGuide: `${SITE}/docs/AGENTS.md`,
    caseStudy: `${SITE}/never-broke-architecture`,
    repository: REPO,
    npm: 'https://www.npmjs.com/package/asasvirtuais',
    turnkeyPartner: FAST_TRACK,
    contact: EMAIL,
  },
}

export function GET() {
  return Response.json(card, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
