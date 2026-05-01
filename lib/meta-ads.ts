export class MetaApiError extends Error {
  code: number;
  userTitle: string;
  userMsg: string;

  constructor(raw: any) {
    const err = raw?.error ?? raw;
    super(err?.message ?? 'Meta API Error');
    this.code = err?.code ?? 0;
    this.userTitle = err?.error_user_title ?? err?.type ?? 'Meta API Error';
    this.userMsg = err?.error_user_msg ?? err?.message ?? 'Unknown error';
  }
}

const BASE = 'https://graph.facebook.com';

function getConfig() {
  const token = process.env.META_ACCESS_TOKEN;
  const version = process.env.META_API_VERSION ?? 'v22.0';
  if (!token) throw new Error('META_ACCESS_TOKEN is not set');
  return { token, version };
}

export async function metaGet(path: string, params: Record<string, string> = {}): Promise<any> {
  const { token, version } = getConfig();
  const url = new URL(`${BASE}/${version}/${path}`);
  url.searchParams.set('access_token', token);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) url.searchParams.set(k, v);
  }
  const res = await fetch(url.toString());
  const json = await res.json();
  if (json.error) throw new MetaApiError(json);
  return json;
}

export async function metaPost(path: string, body: Record<string, any> = {}): Promise<any> {
  const { token, version } = getConfig();
  const url = `${BASE}/${version}/${path}`;
  const form = new URLSearchParams();
  form.set('access_token', token);
  for (const [k, v] of Object.entries(body)) {
    if (v !== undefined && v !== null) {
      form.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
    }
  }
  const res = await fetch(url, { method: 'POST', body: form });
  const json = await res.json();
  if (json.error) throw new MetaApiError(json);
  return json;
}

export async function metaPaginateAll(path: string, params: Record<string, string> = {}): Promise<any[]> {
  const results: any[] = [];
  let cursor: string | null = null;
  let iterations = 0;

  while (iterations < 10) {
    const p = { ...params, limit: '200' };
    if (cursor) p.after = cursor;
    const data = await metaGet(path, p);
    if (data?.data) results.push(...data.data);
    cursor = data?.paging?.cursors?.after ?? null;
    if (!cursor || !data?.paging?.next) break;
    iterations++;
  }
  return results;
}

// SHA-256 hash for PII (phone/email) before sending to Custom Audiences
export async function hashPii(value: string): Promise<string> {
  const normalized = value.trim().toLowerCase();
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(normalized));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}
