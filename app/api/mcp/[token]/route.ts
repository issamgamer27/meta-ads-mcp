export const runtime = 'nodejs';
export const maxDuration = 60;

import { NextRequest, NextResponse } from 'next/server';
import { handleRpc } from '../../../../lib/mcp/rpc-handler';

function tokenOk(token: string): boolean {
  const expected = process.env.MCP_BEARER_TOKEN;
  if (!expected || token.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < token.length; i++) {
    diff |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

export async function POST(
  req: NextRequest,
  { params }: { params: { token: string } }
) {
  if (!tokenOk(params.token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } },
      { status: 400 }
    );
  }

  const response = await handleRpc(body);
  return NextResponse.json(response);
}

export async function GET(
  req: NextRequest,
  { params }: { params: { token: string } }
) {
  if (!tokenOk(params.token)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ status: 'ok', server: 'meta-ads-mcp', version: '1.0.0' });
}
