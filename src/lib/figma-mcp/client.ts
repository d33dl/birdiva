/**
 * Figma MCP Client
 * Connects to the LOCAL Figma Dev Mode MCP server running in Figma Desktop.
 * Endpoint: http://127.0.0.1:3845/mcp (no auth token required — local only)
 *
 * Uses MCP JSON-RPC 2.0 over HTTP+SSE transport.
 * Requires the Accept header to include both application/json and text/event-stream.
 * @see https://modelcontextprotocol.io/docs/concepts/transports
 */

const MCP_ENDPOINT =
    process.env.FIGMA_MCP_URL || 'http://127.0.0.1:3845/mcp'

let _requestId = 1

interface McpRequest {
    jsonrpc: '2.0'
    id?: number
    method: string
    params?: Record<string, unknown>
}

interface McpResponse<T = unknown> {
    jsonrpc: '2.0'
    id: number
    result?: T
    error?: { code: number; message: string; data?: unknown }
}

export interface McpToolContent {
    type: 'text' | 'image'
    text?: string
    data?: string
    mimeType?: string
}

interface McpToolResult {
    content: McpToolContent[]
    isError?: boolean
}

export class FigmaMcpClient {
    private endpoint: string
    private sessionId: string | null = null

    constructor(endpoint?: string) {
        this.endpoint = endpoint || MCP_ENDPOINT
    }

    /**
     * Initialize the MCP session. Called automatically before the first tool call.
     * Sends the initialize handshake and stores the session ID for reuse.
     */
    async initialize(): Promise<void> {
        const res = await fetch(this.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json, text/event-stream',
            },
            body: JSON.stringify({
                jsonrpc: '2.0',
                id: _requestId++,
                method: 'initialize',
                params: {
                    protocolVersion: '2024-11-05',
                    capabilities: {},
                    clientInfo: { name: 'birdiva', version: '1.0.0' },
                },
            }),
        })

        if (!res.ok) {
            throw new Error(`Figma MCP init failed: ${res.status} ${res.statusText}`)
        }

        this.sessionId = res.headers.get('mcp-session-id')

        // Send the required initialized notification (fire-and-forget)
        fetch(this.endpoint, {
            method: 'POST',
            headers: this._headers(),
            body: JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }),
        }).catch(() => {})
    }

    private _headers(): Record<string, string> {
        const h: Record<string, string> = {
            'Content-Type': 'application/json',
            Accept: 'application/json, text/event-stream',
        }
        if (this.sessionId) h['mcp-session-id'] = this.sessionId
        return h
    }

    private async _ensureSession(): Promise<void> {
        if (!this.sessionId) await this.initialize()
    }

    /** Parse an SSE response body ("event: message\ndata: {...}") into the JSON payload */
    private _parseSse<T>(raw: string): McpResponse<T> {
        const dataLine = raw.split('\n').find(l => l.startsWith('data: '))
        return JSON.parse(dataLine ? dataLine.slice(6) : raw)
    }

    /** Send a raw JSON-RPC call to the local MCP server */
    async call<T = unknown>(method: string, params?: Record<string, unknown>): Promise<T> {
        await this._ensureSession()

        const body: McpRequest = {
            jsonrpc: '2.0',
            id: _requestId++,
            method,
            params,
        }

        const res = await fetch(this.endpoint, {
            method: 'POST',
            headers: this._headers(),
            body: JSON.stringify(body),
        })

        if (!res.ok) {
            throw new Error(`Figma MCP HTTP error: ${res.status} ${res.statusText}`)
        }

        const text = await res.text()
        const json = this._parseSse<T>(text)

        if (json.error) {
            throw new Error(`Figma MCP error [${json.error.code}]: ${json.error.message}`)
        }

        return json.result as T
    }

    /** Call a named Figma MCP tool and return its content array */
    private async callTool(name: string, args: Record<string, unknown> = {}): Promise<McpToolContent[]> {
        const result = await this.call<McpToolResult>('tools/call', { name, arguments: args })
        if (result.isError) {
            const msg = result.content.find(c => c.type === 'text')?.text ?? 'Unknown Figma tool error'
            throw new Error(`Figma tool "${name}" error: ${msg}`)
        }
        return result.content
    }

    /** List all tools available from the Figma MCP server */
    async listTools() {
        return this.call('tools/list')
    }

    /**
     * Get all design variables (tokens) from the open Figma file.
     * Uses the get_variable_defs tool on the root page node (0:1) by default.
     *
     * Returns a flat key→value map, e.g.:
     *   { "ui-colors/icon/warning": "#ffce6f", "spacing/m": "12", ... }
     */
    async getVariables(nodeId = '0:1'): Promise<Record<string, string>> {
        const content = await this.callTool('get_variable_defs', {
            nodeId,
            clientLanguages: 'typescript',
            clientFrameworks: 'react,next',
        })
        const text = content.find(c => c.type === 'text')?.text ?? '{}'
        return JSON.parse(text)
    }

    /** Alias for backwards compatibility */
    async getVariablesFlat(nodeId = '0:1'): Promise<Record<string, string>> {
        return this.getVariables(nodeId)
    }

    /**
     * Get structural metadata for a Figma node (XML, includes IDs, names, positions).
     * Defaults to root page (0:1) if no nodeId is provided.
     */
    async getMetadata(nodeId = '0:1'): Promise<string> {
        const content = await this.callTool('get_metadata', {
            nodeId,
            clientLanguages: 'typescript',
            clientFrameworks: 'react,next',
        })
        return content.find(c => c.type === 'text')?.text ?? ''
    }

    /**
     * Get design context for a node: reference code, screenshot, and metadata.
     * This is the primary tool for design-to-code workflows.
     */
    async getDesignContext(nodeId?: string): Promise<McpToolContent[]> {
        const args: Record<string, unknown> = {
            clientLanguages: 'typescript',
            clientFrameworks: 'react,next',
        }
        if (nodeId) args.nodeId = nodeId
        return this.callTool('get_design_context', args)
    }

    /**
     * Get a screenshot of the currently selected or specified Figma node.
     * Returns the base64-encoded image data, or null if unavailable.
     */
    async getScreenshot(nodeId?: string): Promise<string | null> {
        const args: Record<string, unknown> = {
            clientLanguages: 'typescript',
            clientFrameworks: 'react,next',
        }
        if (nodeId) args.nodeId = nodeId
        const content = await this.callTool('get_screenshot', args)
        return content.find(c => c.type === 'image')?.data ?? null
    }

    /** Ping the MCP server to check it's alive */
    async ping() {
        return this.call('ping')
    }
}

export const figmaClient = new FigmaMcpClient()
