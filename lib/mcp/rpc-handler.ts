import { TOOLS, HANDLERS } from './tools';
import { MetaApiError } from '../meta-ads';
import { logToolCall } from '../supabase';

export async function handleRpc(body: any): Promise<any> {
  const { jsonrpc, id, method, params } = body;

  // ── MCP handshake ──────────────────────────────────────
  if (method === 'initialize') {
    return {
      jsonrpc: '2.0', id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'meta-ads-mcp', version: '1.0.0' },
      },
    };
  }

  if (method === 'notifications/initialized') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  if (method === 'tools/list') {
    return {
      jsonrpc: '2.0', id,
      result: { tools: TOOLS },
    };
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const args = params?.arguments ?? {};
    const handler = HANDLERS[toolName];

    if (!handler) {
      return {
        jsonrpc: '2.0', id,
        error: { code: -32601, message: `Tool not found: ${toolName}` },
      };
    }

    const start = Date.now();
    let result: any;
    let errorMsg: string | undefined;

    try {
      result = await handler(args);
      await logToolCall({
        tool_name: toolName,
        arguments: args,
        result,
        duration_ms: Date.now() - start,
        ad_account_id: args.account_id,
      });
      return {
        jsonrpc: '2.0', id,
        result: { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] },
      };
    } catch (err: any) {
      const duration_ms = Date.now() - start;
      if (err instanceof MetaApiError) {
        errorMsg = `${err.userTitle}: ${err.userMsg}`;
      } else {
        errorMsg = err.message ?? 'Unknown error';
      }
      await logToolCall({
        tool_name: toolName,
        arguments: args,
        error: errorMsg,
        duration_ms,
        ad_account_id: args.account_id,
      });
      return {
        jsonrpc: '2.0', id,
        result: {
          content: [{ type: 'text', text: `Error: ${errorMsg}` }],
          isError: true,
        },
      };
    }
  }

  return {
    jsonrpc: '2.0', id,
    error: { code: -32601, message: `Method not found: ${method}` },
  };
}
