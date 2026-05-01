import { metaPost } from '../../meta-ads';
import { resolveAlias } from '../../supabase';

// Safety: always create as PAUSED
export async function create_campaign(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const body: any = {
    name: args.name,
    objective: args.objective,
    status: 'PAUSED', // Safety: always PAUSED
    special_ad_categories: args.special_ad_categories ?? [],
  };
  if (args.daily_budget) body.daily_budget = Math.round(args.daily_budget * 100);
  if (args.lifetime_budget) body.lifetime_budget = Math.round(args.lifetime_budget * 100);
  const data = await metaPost(`${accountId}/campaigns`, body);
  return { campaign_id: data.id, status: 'PAUSED', name: args.name };
}

export async function create_adset(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const body: any = {
    name: args.name,
    campaign_id: args.campaign_id,
    status: 'PAUSED', // Safety: always PAUSED
    optimization_goal: args.optimization_goal ?? 'REACH',
    billing_event: args.billing_event ?? 'IMPRESSIONS',
    targeting: args.targeting ?? { geo_locations: { countries: ['US'] } },
    // Required since 2025
    advantage_audience: args.advantage_audience ?? 0,
  };
  if (args.daily_budget) body.daily_budget = Math.round(args.daily_budget * 100);
  if (args.lifetime_budget) body.lifetime_budget = Math.round(args.lifetime_budget * 100);
  if (args.bid_amount) body.bid_amount = Math.round(args.bid_amount * 100);
  if (args.start_time) body.start_time = args.start_time;
  if (args.end_time) body.end_time = args.end_time;
  const data = await metaPost(`${accountId}/adsets`, body);
  return { adset_id: data.id, status: 'PAUSED', name: args.name };
}

export async function create_ad_creative(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const body: any = {
    name: args.name,
    object_story_spec: args.object_story_spec,
  };
  if (args.degrees_of_freedom_spec) body.degrees_of_freedom_spec = args.degrees_of_freedom_spec;
  const data = await metaPost(`${accountId}/adcreatives`, body);
  return { creative_id: data.id, name: args.name };
}

export async function create_ad(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const body: any = {
    name: args.name,
    adset_id: args.adset_id,
    creative: { creative_id: args.creative_id },
    status: 'PAUSED', // Safety: always PAUSED
  };
  const data = await metaPost(`${accountId}/ads`, body);
  return { ad_id: data.id, status: 'PAUSED', name: args.name };
}

export async function update_ad_creative(args: any) {
  const { creative_id, ...updates } = args;
  const data = await metaPost(creative_id, updates);
  return { success: data.success ?? true, creative_id };
}
