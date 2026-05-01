import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createSupabaseClient(url, key);
}

export async function resolveAlias(accountRef: string): Promise<string> {
  const db = createClient();
  // Try alias first
  const { data } = await db
    .from('meta_account_aliases')
    .select('ad_account_id')
    .eq('alias', accountRef)
    .single();
  if (data) return data.ad_account_id;
  // Return as-is (already an ID)
  return accountRef.startsWith('act_') ? accountRef : `act_${accountRef}`;
}

export async function logToolCall(params: {
  tool_name: string;
  arguments: any;
  result?: any;
  error?: string;
  duration_ms: number;
  ad_account_id?: string;
}) {
  try {
    const db = createClient();
    await db.from('meta_tool_calls').insert(params);
  } catch (e) {
    // Non-blocking — never fail the main request due to logging
    console.error('Audit log error:', e);
  }
}
