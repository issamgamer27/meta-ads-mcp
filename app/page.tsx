export default function Home() {
  const checks = [
    { label: 'MCP_BEARER_TOKEN', ok: !!process.env.MCP_BEARER_TOKEN },
    { label: 'META_ACCESS_TOKEN', ok: !!process.env.META_ACCESS_TOKEN },
    { label: 'NEXT_PUBLIC_SUPABASE_URL', ok: !!process.env.NEXT_PUBLIC_SUPABASE_URL },
    { label: 'SUPABASE_SERVICE_ROLE_KEY', ok: !!process.env.SUPABASE_SERVICE_ROLE_KEY },
  ];

  const tools = [
    'list_ad_accounts', 'get_account_details', 'list_campaigns', 'list_adsets',
    'list_ads', 'get_ad_creative', 'list_pages', 'list_instagram_accounts',
    'get_campaign_insights', 'set_campaign_status', 'set_adset_status', 'set_ad_status',
    'update_budget', 'create_campaign', 'create_adset', 'create_ad_creative',
    'create_ad', 'update_ad_creative', 'list_audiences', 'create_custom_audience',
    'add_users_to_audience', 'create_lookalike_audience',
  ];

  const allOk = checks.every(c => c.ok);

  return (
    <main style={{ maxWidth: 700, margin: '60px auto', padding: '0 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1877f2', margin: '0 0 8px' }}>
          🚀 Meta Ads MCP Server
        </h1>
        <p style={{ color: '#aaa', margin: 0 }}>
          {allOk ? '✅ جميع المتغيرات جاهزة — الخادم يعمل بشكل صحيح' : '⚠️ بعض المتغيرات مفقودة'}
        </p>
      </div>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 16, color: '#888', textTransform: 'uppercase', letterSpacing: 1 }}>
          Environment Variables
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {checks.map(c => (
            <div key={c.label} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              background: '#1a1a1a', borderRadius: 8, padding: '10px 16px',
              border: `1px solid ${c.ok ? '#1a3a1a' : '#3a1a1a'}`
            }}>
              <span style={{ fontSize: 18 }}>{c.ok ? '✅' : '❌'}</span>
              <code style={{ color: c.ok ? '#4caf50' : '#f44336', fontSize: 14 }}>{c.label}</code>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: 16, color: '#888', textTransform: 'uppercase', letterSpacing: 1 }}>
          Available Tools ({tools.length})
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {tools.map(t => (
            <div key={t} style={{
              background: '#1a1a1a', borderRadius: 6, padding: '8px 12px',
              border: '1px solid #2a2a2a', fontSize: 13
            }}>
              <code style={{ color: '#64b5f6' }}>{t}</code>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
