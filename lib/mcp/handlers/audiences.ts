import { metaGet, metaPost, metaPaginateAll, hashPii } from '../../meta-ads';
import { resolveAlias } from '../../supabase';

export async function list_audiences(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const data = await metaPaginateAll(`${accountId}/customaudiences`, {
    fields: 'id,name,subtype,approximate_count,description',
  });
  return { audiences: data };
}

export async function create_custom_audience(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const body: any = {
    name: args.name,
    subtype: args.subtype ?? 'CUSTOM',
    description: args.description ?? '',
    customer_file_source: args.customer_file_source ?? 'USER_PROVIDED_ONLY',
  };
  const data = await metaPost(`${accountId}/customaudiences`, body);
  return { audience_id: data.id, name: args.name };
}

export async function add_users_to_audience(args: any) {
  const { audience_id, users, schema } = args;
  // Hash PII before sending
  const hashed = await Promise.all(
    users.map(async (u: string) => [await hashPii(u)])
  );
  const body = {
    payload: {
      schema: schema ?? ['EMAIL'],
      data: hashed,
    },
  };
  const data = await metaPost(`${audience_id}/users`, body);
  return { audience_id, added: data.num_received, invalid: data.num_invalid_entries };
}

export async function create_lookalike_audience(args: any) {
  const accountId = await resolveAlias(args.account_id);
  const body = {
    name: args.name,
    origin_audience_id: args.origin_audience_id,
    lookalike_spec: JSON.stringify({
      type: args.type ?? 'similarity',
      ratio: args.ratio ?? 0.01,
      country: args.country ?? 'US',
    }),
  };
  const data = await metaPost(`${accountId}/customaudiences`, body);
  return { audience_id: data.id, name: args.name };
}
