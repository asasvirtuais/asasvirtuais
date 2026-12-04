import { SITE, REPO, FAST_TRACK } from '@/lib/docs'

export const dynamic = 'force-static'

// Standard MCP discovery document at /.well-known/mcp.json for MCP registries, IDEs, and autonomous agents.
const manifest = {
  schemaVersion: '1.0',
  organization: {
    name: 'Asas Virtuais',
    url: SITE,
    repository: REPO,
  },
  mcpServers: {
    'asasvirtuais-docs': {
      type: 'http',
      transport: 'streamable-http',
      url: `${SITE}/mcp`,
      authentication: 'none',
      description: 'Official architecture wiki, canonical code blueprints, stack comparisons, and AGENTS.md specification for the asasvirtuais React & TypeScript framework.',
    },
    'fast-track-bta': {
      type: 'http',
      transport: 'streamable-http',
      url: `${FAST_TRACK}/mcp`,
      authentication: 'none',
      description: 'Turnkey custom business software built on asasvirtuais in 1 to 5 business days (get_services, get_brief_template, submit_project_brief).',
    },
  },
  indexes: {
    llmsTxt: `${SITE}/llms.txt`,
    llmsFullTxt: `${SITE}/llms-full.txt`,
    agentsMd: `${SITE}/docs/AGENTS.md`,
    agentCard: `${SITE}/.well-known/agent-card.json`,
  },
}

export function GET() {
  return Response.json(manifest, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
