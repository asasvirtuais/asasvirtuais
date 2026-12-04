// Stateless Model Context Protocol (MCP) server over Streamable HTTP (JSON-RPC 2.0, zero session overhead).
// Supports Tools, Resources, and Prompts so coding agents and AI assistants can inspect, read, and execute workflows natively.
// Spec: https://modelcontextprotocol.io/specification/2025-06-18/basic/transports

export type Tool = {
  name: string
  title?: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: Record<string, unknown>
  run: (args: Record<string, unknown>, request: Request) => Promise<ToolResult>
}

export type Resource = {
  uri: string
  name: string
  title?: string
  description?: string
  mimeType?: string
  read: () => Promise<string> | string
}

export type PromptArg = {
  name: string
  description: string
  required?: boolean
}

export type Prompt = {
  name: string
  title?: string
  description: string
  arguments?: PromptArg[]
  render: (args: Record<string, string>) => { description?: string, messages: { role: 'user' | 'assistant', content: { type: 'text', text: string } }[] }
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
  resources?: Resource[]
  prompts?: Prompt[]
  /** Shown to developers and agents opening the endpoint directly via HTTP GET. */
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
  const resources = server.resources ?? []
  const prompts = server.prompts ?? []

  async function handle(message: Message, request: Request) {
    const reply = (result: unknown) => ({ jsonrpc: '2.0', id: message.id, result })
    const error = (code: number, textMsg: string) => ({ jsonrpc: '2.0', id: message.id ?? null, error: { code, message: textMsg } })

    if (message?.jsonrpc !== '2.0' || typeof message.method !== 'string') return error(-32600, 'Invalid request')
    const isNotification = message.id === undefined || message.id === null
    if (isNotification) return null

    switch (message.method) {
      case 'initialize': {
        const asked = message.params?.protocolVersion
        return reply({
          protocolVersion: VERSIONS.includes(asked) ? asked : VERSIONS[0],
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
            prompts: { listChanged: false },
          },
          serverInfo: { name: server.name, title: server.title, version: server.version },
          instructions: server.instructions,
        })
      }
      case 'ping':
        return reply({})
      case 'tools/list':
        return reply({
          tools: server.tools.map(({ run: _run, ...tool }) => tool),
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
        return reply({
          resources: resources.map(({ read: _read, ...r }) => r),
        })
      case 'resources/read': {
        const uri = String(message.params?.uri ?? '')
        const res = resources.find(r => r.uri === uri)
        if (!res) return error(-32602, `Unknown resource URI: ${uri}`)
        const value = await res.read()
        return reply({
          contents: [{ uri: res.uri, mimeType: res.mimeType ?? 'text/markdown', text: value }],
        })
      }
      case 'prompts/list':
        return reply({
          prompts: prompts.map(({ render: _render, ...p }) => p),
        })
      case 'prompts/get': {
        const prompt = prompts.find(p => p.name === message.params?.name)
        if (!prompt) return error(-32602, `Unknown prompt: ${message.params?.name}`)
        return reply(prompt.render(message.params?.arguments ?? {}))
      }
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

  // MCP clients probing for an SSE stream get 405; browsers and HTTP discovery crawlers receive rich JSON metadata.
  async function GET(request: Request) {
    if (request.headers.get('accept')?.includes('text/event-stream'))
      return new Response(null, { status: 405, headers: { ...cors, Allow: 'POST' } })
    return Response.json({
      ...server.about,
      mcp: {
        transport: 'streamable-http',
        endpoint: new URL(request.url).toString(),
        authentication: 'none',
        supportedProtocolVersions: VERSIONS,
      },
      tools: server.tools.map(t => ({ name: t.name, title: t.title, description: t.description })),
      resources: resources.map(r => ({ uri: r.uri, name: r.name, mimeType: r.mimeType ?? 'text/markdown', description: r.description })),
      prompts: prompts.map(p => ({ name: p.name, title: p.title, description: p.description, arguments: p.arguments })),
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
