import { metaPost } from '../../meta-ads';
import { resolveAlias } from '../../supabase';

export async function set_campaign_status(args: any) {
  const { campaign_id, status } = args;
  const allowed = ['ACTIVE', 'PAUSED', 'ARCHIVED'];
  if (!allowed.includes(status)) throw new Error(`Invalid status. Use: ${allowed.join(', ')}`);
  const data = await metaPost(campaign_id, { status });
  return { success: data.success ?? true, campaign_id, status };
}

export async function set_adset_status(args: any) {
  const { adset_id, status } = args;
  const allowed = ['ACTIVE', 'PAUSED', 'ARCHIVED'];
  if (!allowed.includes(status)) throw new Error(`Invalid status. Use: ${allowed.join(', ')}`);
  const data = await metaPost(adset_id, { status });
  return { success: data.success ?? true, adset_id, status };
}

export async function set_ad_status(args: any) {
  const { ad_id, status } = args;
  const allowed = ['ACTIVE', 'PAUSED', 'ARCHIVED'];
  if (!allowed.includes(status)) throw new Error(`Invalid status. Use: ${allowed.join(', ')}`);
  const data = await metaPost(ad_id, { status });
  return { success: data.success ?? true, ad_id, status };
}

export async function update_budget(args: any) {
  const { entity_id, daily_budget, lifetime_budget } = args;
  const body: any = {};
  if (daily_budget !== undefined) body.daily_budget = Math.round(daily_budget * 100); // cents
  if (lifetime_budget !== undefined) body.lifetime_budget = Math.round(lifetime_budget * 100);
  if (!body.daily_budget && !body.lifetime_budget) throw new Error('Provide daily_budget or lifetime_budget');
  const data = await metaPost(entity_id, body);
  return { success: data.success ?? true, entity_id, updated: body };
}
