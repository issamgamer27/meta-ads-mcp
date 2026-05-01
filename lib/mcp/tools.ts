import * as read from './handlers/read';
import * as write from './handlers/write';
import * as create from './handlers/create';
import * as audiences from './handlers/audiences';

export const TOOLS = [
  // ── READ ──────────────────────────────────────────────
  {
    name: 'list_ad_accounts',
    description: 'List all Meta ad accounts accessible with the current token',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'get_account_details',
    description: 'Get details for a specific ad account',
    inputSchema: {
      type: 'object',
      required: ['account_id'],
      properties: { account_id: { type: 'string', description: 'Ad account ID or alias (e.g. act_123 or "my-brand")' } },
    },
  },
  {
    name: 'list_campaigns',
    description: 'List campaigns in an ad account',
    inputSchema: {
      type: 'object',
      required: ['account_id'],
      properties: {
        account_id: { type: 'string' },
        status: { type: 'string', description: 'Filter by status: ACTIVE, PAUSED, ARCHIVED' },
      },
    },
  },
  {
    name: 'list_adsets',
    description: 'List ad sets in an ad account',
    inputSchema: {
      type: 'object',
      required: ['account_id'],
      properties: {
        account_id: { type: 'string' },
        campaign_id: { type: 'string', description: 'Filter by campaign ID' },
      },
    },
  },
  {
    name: 'list_ads',
    description: 'List ads in an ad account',
    inputSchema: {
      type: 'object',
      required: ['account_id'],
      properties: {
        account_id: { type: 'string' },
        adset_id: { type: 'string', description: 'Filter by ad set ID' },
      },
    },
  },
  {
    name: 'get_ad_creative',
    description: 'Get creative details for an ad',
    inputSchema: {
      type: 'object',
      required: ['creative_id'],
      properties: { creative_id: { type: 'string' } },
    },
  },
  {
    name: 'list_pages',
    description: 'List Facebook Pages managed by the current user',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'list_instagram_accounts',
    description: 'List Instagram business accounts linked to Facebook Pages',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'get_campaign_insights',
    description: 'Get performance insights for a campaign',
    inputSchema: {
      type: 'object',
      required: ['campaign_id'],
      properties: {
        campaign_id: { type: 'string' },
        date_preset: { type: 'string', description: 'e.g. last_7d, last_30d, this_month' },
        level: { type: 'string', description: 'campaign, adset, or ad' },
        time_increment: { type: 'string', description: '1 for daily breakdown' },
      },
    },
  },
  // ── WRITE: STATUS & BUDGET ────────────────────────────
  {
    name: 'set_campaign_status',
    description: 'Pause, activate, or archive a campaign',
    inputSchema: {
      type: 'object',
      required: ['campaign_id', 'status'],
      properties: {
        campaign_id: { type: 'string' },
        status: { type: 'string', enum: ['ACTIVE', 'PAUSED', 'ARCHIVED'] },
      },
    },
  },
  {
    name: 'set_adset_status',
    description: 'Pause, activate, or archive an ad set',
    inputSchema: {
      type: 'object',
      required: ['adset_id', 'status'],
      properties: {
        adset_id: { type: 'string' },
        status: { type: 'string', enum: ['ACTIVE', 'PAUSED', 'ARCHIVED'] },
      },
    },
  },
  {
    name: 'set_ad_status',
    description: 'Pause, activate, or archive an ad',
    inputSchema: {
      type: 'object',
      required: ['ad_id', 'status'],
      properties: {
        ad_id: { type: 'string' },
        status: { type: 'string', enum: ['ACTIVE', 'PAUSED', 'ARCHIVED'] },
      },
    },
  },
  {
    name: 'update_budget',
    description: 'Update daily or lifetime budget for a campaign or ad set (in USD)',
    inputSchema: {
      type: 'object',
      required: ['entity_id'],
      properties: {
        entity_id: { type: 'string', description: 'Campaign ID or Ad Set ID' },
        daily_budget: { type: 'number', description: 'Daily budget in USD' },
        lifetime_budget: { type: 'number', description: 'Lifetime budget in USD' },
      },
    },
  },
  // ── WRITE: CREATION ───────────────────────────────────
  {
    name: 'create_campaign',
    description: 'Create a new campaign (always starts PAUSED for safety)',
    inputSchema: {
      type: 'object',
      required: ['account_id', 'name', 'objective'],
      properties: {
        account_id: { type: 'string' },
        name: { type: 'string' },
        objective: { type: 'string', description: 'e.g. OUTCOME_TRAFFIC, OUTCOME_AWARENESS, OUTCOME_LEADS, OUTCOME_SALES' },
        daily_budget: { type: 'number' },
        lifetime_budget: { type: 'number' },
        special_ad_categories: { type: 'array', items: { type: 'string' } },
      },
    },
  },
  {
    name: 'create_adset',
    description: 'Create a new ad set (always starts PAUSED for safety)',
    inputSchema: {
      type: 'object',
      required: ['account_id', 'campaign_id', 'name'],
      properties: {
        account_id: { type: 'string' },
        campaign_id: { type: 'string' },
        name: { type: 'string' },
        optimization_goal: { type: 'string' },
        billing_event: { type: 'string' },
        daily_budget: { type: 'number' },
        lifetime_budget: { type: 'number' },
        bid_amount: { type: 'number' },
        targeting: { type: 'object' },
        advantage_audience: { type: 'number', description: '0=off, 1=on' },
        start_time: { type: 'string' },
        end_time: { type: 'string' },
      },
    },
  },
  {
    name: 'create_ad_creative',
    description: 'Create an ad creative',
    inputSchema: {
      type: 'object',
      required: ['account_id', 'name', 'object_story_spec'],
      properties: {
        account_id: { type: 'string' },
        name: { type: 'string' },
        object_story_spec: { type: 'object', description: 'Facebook page post spec' },
        degrees_of_freedom_spec: { type: 'object' },
      },
    },
  },
  {
    name: 'create_ad',
    description: 'Create a new ad (always starts PAUSED for safety)',
    inputSchema: {
      type: 'object',
      required: ['account_id', 'adset_id', 'creative_id', 'name'],
      properties: {
        account_id: { type: 'string' },
        adset_id: { type: 'string' },
        creative_id: { type: 'string' },
        name: { type: 'string' },
      },
    },
  },
  {
    name: 'update_ad_creative',
    description: 'Update an existing ad creative',
    inputSchema: {
      type: 'object',
      required: ['creative_id'],
      properties: {
        creative_id: { type: 'string' },
        name: { type: 'string' },
        object_story_spec: { type: 'object' },
      },
    },
  },
  // ── AUDIENCES ─────────────────────────────────────────
  {
    name: 'list_audiences',
    description: 'List custom audiences in an ad account',
    inputSchema: {
      type: 'object',
      required: ['account_id'],
      properties: { account_id: { type: 'string' } },
    },
  },
  {
    name: 'create_custom_audience',
    description: 'Create a new custom audience',
    inputSchema: {
      type: 'object',
      required: ['account_id', 'name'],
      properties: {
        account_id: { type: 'string' },
        name: { type: 'string' },
        subtype: { type: 'string', description: 'CUSTOM, WEBSITE, APP, etc.' },
        description: { type: 'string' },
        customer_file_source: { type: 'string' },
      },
    },
  },
  {
    name: 'add_users_to_audience',
    description: 'Add hashed users (emails/phones) to a custom audience',
    inputSchema: {
      type: 'object',
      required: ['audience_id', 'users'],
      properties: {
        audience_id: { type: 'string' },
        users: { type: 'array', items: { type: 'string' }, description: 'List of emails or phone numbers (will be SHA-256 hashed)' },
        schema: { type: 'array', description: 'e.g. ["EMAIL"] or ["PHONE"]' },
      },
    },
  },
  {
    name: 'create_lookalike_audience',
    description: 'Create a lookalike audience from an existing custom audience',
    inputSchema: {
      type: 'object',
      required: ['account_id', 'name', 'origin_audience_id'],
      properties: {
        account_id: { type: 'string' },
        name: { type: 'string' },
        origin_audience_id: { type: 'string' },
        country: { type: 'string', description: 'Target country code e.g. US, DZ, EG' },
        ratio: { type: 'number', description: '0.01 to 0.20 (1% to 20%)' },
        type: { type: 'string', description: 'similarity or reach' },
      },
    },
  },
];

// Handler map
export const HANDLERS: Record<string, (args: any) => Promise<any>> = {
  list_ad_accounts: read.list_ad_accounts,
  get_account_details: read.get_account_details,
  list_campaigns: read.list_campaigns,
  list_adsets: read.list_adsets,
  list_ads: read.list_ads,
  get_ad_creative: read.get_ad_creative,
  list_pages: read.list_pages,
  list_instagram_accounts: read.list_instagram_accounts,
  get_campaign_insights: read.get_campaign_insights,
  set_campaign_status: write.set_campaign_status,
  set_adset_status: write.set_adset_status,
  set_ad_status: write.set_ad_status,
  update_budget: write.update_budget,
  create_campaign: create.create_campaign,
  create_adset: create.create_adset,
  create_ad_creative: create.create_ad_creative,
  create_ad: create.create_ad,
  update_ad_creative: create.update_ad_creative,
  list_audiences: audiences.list_audiences,
  create_custom_audience: audiences.create_custom_audience,
  add_users_to_audience: audiences.add_users_to_audience,
  create_lookalike_audience: audiences.create_lookalike_audience,
};
