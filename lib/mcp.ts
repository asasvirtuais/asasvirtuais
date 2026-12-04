// A small, stateless MCP server over the Streamable HTTP transport (JSON responses, no sessions).
// Spec: https://modelcontextprotocol.io/specification/2025-06-18/basic/transports

export type Tool = {
  name: string
  title?: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: Record<string, unknown>
  run: (args: Record<string, unknown>, request: Request) => Promise<ToolResult>
}

export type ToolResult = {
  content: { type: 'text', text: string }[]
  structuredContent?: Record<string, unknown>
  isError?: boolean
}

export const text = (value: string, structuredContent?: Record<string, unknown>): ToolResult =>
  ({ content: [{ type: 'text', text: value }], ...(structuredContent ? { structuredContent } : {}) })

export const failure = (message: string): ToolResult =>
  ({ content: [{ type: 'text', text: message }], isError: true })

type Server = {
  name: string
  title: string
  version: string
  instructions: string
  tools: Tool[]
  /** Shown to people and agents who open the endpoint in a browser. */
  about: Record<string, unknown>
}

type Message = { jsonrpc: '2.0', id?: string | number | null, method?: string, params?: any }

const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']

export const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id',
}

export function mcpServer(server: Server) {
  async function handle(message: Message, request: Request) {
    const reply = (result: unknown) => ({ jsonrpc: '2.0', id: message.id, result })
    const error = (code: number, text: string) => ({ jsonrpc: '2.0', id: message.id ?? null, error: { code, message: text } })

    if (message?.jsonrpc !== '2.0' || typeof message.method !== 'string') return error(-32600, 'Invalid request')
    const isNotification = message.id === undefined || message.id === null
    if (isNotification) return null

    switch (message.method) {
      case 'initialize': {
        const asked = message.params?.protocolVersion
        return reply({
          protocolVersion: VERSIONS.includes(asked) ? asked : VERSIONS[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: server.name, title: server.title, version: server.version },
          instructions: server.instructions,
        })
      }
      case 'ping':
        return reply({})
      case 'tools/list':
        return reply({
          tools: server.tools.map(({ run, ...tool }) => tool),
        })
      case 'tools/call': {
        const tool = server.tools.find(t => t.name === message.params?.name)
        if (!tool) return error(-32602, `Unknown tool: ${message.params?.name}`)
        try {
          return reply(await tool.run(message.params?.arguments ?? {}, request))
        } catch (e) {
          return reply(failure((e as Error).message))
        }
      }
      case 'resources/list':
        return reply({ resources: [] })
      case 'prompts/list':
        return reply({ prompts: [] })
      default:
        return error(-32601, `Method not found: ${message.method}`)
    }
  }

  async function POST(request: Request) {
    let body: unknown
    try { body = await request.json() }
    catch { return Response.json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, { status: 400, headers: cors }) }

    const batch = Array.isArray(body)
    const messages = (batch ? body : [body]) as Message[]
    const responses = (await Promise.all(messages.map(m => handle(m, request)))).filter(Boolean)
    if (!responses.length) return new Response(null, { status: 202, headers: cors })
    return Response.json(batch ? responses : responses[0], { headers: cors })
  }

  // MCP clients that ask for an SSE stream get 405 (this server doesn't open one). Anyone else gets a description.
  async function GET(request: Request) {
    if (request.headers.get('accept')?.includes('text/event-stream'))
      return new Response(null, { status: 405, headers: { ...cors, Allow: 'POST' } })
    return Response.json({
      ...server.about,
      mcp: { transport: 'streamable-http', endpoint: new URL(request.url).toString(), authentication: 'none' },
      tools: server.tools.map(t => ({ name: t.name, description: t.description })),
    }, { headers: cors })
  }

  async function DELETE() {
    return new Response(null, { status: 405, headers: { ...cors, Allow: 'POST' } })
  }

  async function OPTIONS() {
    return new Response(null, { status: 204, headers: cors })
  }

  return { GET, POST, DELETE, OPTIONS }
}
