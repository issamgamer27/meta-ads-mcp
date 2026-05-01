import { metaGet, metaPaginateAll } from '../../meta-ads';
import { resolveAlias } from '../../supabase';

export async function list_ad_accounts(_args: any) {
  const data = await metaPaginateAll('me/adaccounts', {
    fields: 'id,name,account_status,currency,timezone_name,amount_spent,balance',
  });
  return { accounts: data };
}

export async function get_account_details(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const data = await metaGet(accountId, {
    fields: 'id,name,account_status,currency,timezone_name,amount_spent,balance,spend_cap,business',
  });
  return data;
}

export async function list_campaigns(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const params: any = {
    fields: 'id,name,status,objective,daily_budget,lifetime_budget,buying_type',
  };
  if (args.status) params.effective_status = JSON.stringify([args.status]);
  const data = await metaPaginateAll(`${accountId}/campaigns`, params);
  return { campaigns: data };
}

export async function list_adsets(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const params: any = {
    fields: 'id,name,status,campaign_id,daily_budget,lifetime_budget,targeting,optimization_goal,billing_event',
  };
  if (args.campaign_id) params.campaign_id = args.campaign_id;
  const data = await metaPaginateAll(`${accountId}/adsets`, params);
  return { adsets: data };
}

export async function list_ads(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const params: any = {
    fields: 'id,name,status,adset_id,campaign_id,creative',
  };
  if (args.adset_id) params.adset_id = args.adset_id;
  const data = await metaPaginateAll(`${accountId}/ads`, params);
  return { ads: data };
}

export async function get_ad_creative(args: any) {
  const data = await metaGet(args.creative_id, {
    fields: 'id,name,title,body,image_url,video_id,object_story_spec,call_to_action_type',
  });
  return data;
}

export async function list_pages(_args: any) {
  const data = await metaPaginateAll('me/accounts', {
    fields: 'id,name,category,fan_count,instagram_business_account',
  });
  return { pages: data };
}

export async function list_instagram_accounts(_args: any) {
  const data = await metaPaginateAll('me/accounts', {
    fields: 'id,name,instagram_business_account{id,name,username,followers_count}',
  });
  const igAccounts = data
    .filter((p: any) => p.instagram_business_account)
    .map((p: any) => ({ page_id: p.id, page_name: p.name, ...p.instagram_business_account }));
  return { instagram_accounts: igAccounts };
}

export async function get_campaign_insights(args: any) {
  const campaignId = args.campaign_id;
  const params: any = {
    fields: 'impressions,clicks,spend,ctr,cpc,cpm,reach,frequency,actions,cost_per_action_type',
    date_preset: args.date_preset ?? 'last_30d',
    level: args.level ?? 'campaign',
  };
  if (args.time_increment) params.time_increment = args.time_increment;
  const data = await metaGet(`${campaignId}/insights`, params);
  return data;
}
