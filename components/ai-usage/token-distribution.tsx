const rows = [
  { label: '18.4M Tokens', width: 100, proPct: 65 },
  { label: '15.1M Tokens', width: 88, proPct: 40 },
  { label: '12.8M Tokens', width: 78, proPct: 48 },
  { label: '9.2M Tokens', width: 64, proPct: 30 },
  { label: '7.5M Tokens', width: 56, proPct: 62 },
]

export function TokenDistribution() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-foreground">
          Token Distribution by Tenant
        </h2>
        <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-primary" />
            Gemini Pro
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-gold" />
            Gemini Flash
          </span>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-8">
        {rows.map((r) => (
          <div key={r.label}>
            <p className="mb-2 text-right text-xs font-medium text-muted-foreground">
              {r.label}
            </p>
            <div className="flex h-3 overflow-hidden rounded-full" style={{ width: `${r.width}%` }}>
              <div className="h-full bg-primary" style={{ width: `${r.proPct}%` }} />
              <div className="h-full bg-gold" style={{ width: `${100 - r.proPct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
