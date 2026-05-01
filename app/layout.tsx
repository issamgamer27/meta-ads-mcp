export const metadata = { title: 'Meta Ads MCP Server' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#0f0f0f', color: '#fff' }}>
        {children}
      </body>
    </html>
  );
}
