import { Shell, PageHeader } from '@/components/dashboard/shell'
import { TokenDistribution } from '@/components/ai-usage/token-distribution'
import { RangeToggle } from '@/components/ai-usage/range-toggle'
import {
  Wallet,
  Gauge,
  TriangleAlert,
  CircleDashed,
  TrendingUp,
  CheckCircle2,
  SlidersHorizontal,
  Download,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  AlertCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const metrics = [
  {
    icon: Wallet,
    label: 'ESTIMATED COST (USD)',
    value: '$12,482.50',
    foot: (
      <span className="flex items-center gap-1 text-danger">
        <TrendingUp className="size-3.5" />
        4.2% vs prev period
      </span>
    ),
  },
  {
    icon: Gauge,
    label: 'AVG RESPONSE LATENCY',
    value: '1.24s',
    foot: (
      <span className="flex items-center gap-1 text-danger">
        <TrendingUp className="size-3.5" />
        120ms spike detected
      </span>
    ),
  },
  {
    icon: TriangleAlert,
    iconColor: 'text-danger',
    label: 'ERROR RATE (TIMEOUTS)',
    value: '0.08%',
    foot: (
      <span className="flex items-center gap-1 text-success">
        <CheckCircle2 className="size-3.5" />
        Within SLA threshold
      </span>
    ),
  },
  {
    icon: CircleDashed,
    label: 'TOTAL TOKENS (GEMINI)',
    value: '84.2M',
    foot: <span className="text-muted-foreground">Total consumption</span>,
  },
]

const regions = [
  { name: 'US-Central-1', uptime: '99.98%', dot: 'bg-success', badge: 'text-success' },
  { name: 'EU-West-3', uptime: '99.99%', dot: 'bg-success', badge: 'text-success' },
  {
    name: 'ASIA-East-1',
    uptime: '97.42%',
    dot: 'bg-warning',
    badge: 'bg-warning/20 text-warning',
  },
]

const apiRows = [
  {
    initials: 'EM',
    plan: 'Enterprise Plan',
    model: 'Gemini 1.5 Pro',
    modelDot: 'bg-primary',
    tokens: '18,412,903',
    spend: '$412.90',
    latency: '0.82s',
    errors: '0.02%',
    errStyle: 'bg-success/10 text-success',
  },
  {
    initials: 'DM',
    plan: 'Pro Plan',
    model: 'Gemini 1.5 Flash',
    modelDot: 'bg-gold',
    tokens: '15,102,441',
    spend: '$188.40',
    latency: '0.45s',
    errors: '0.01%',
    errStyle: 'bg-success/10 text-success',
  },
  {
    initials: 'NK',
    plan: 'Enterprise Plan',
    model: 'Gemini 1.5 Pro',
    modelDot: 'bg-primary',
    tokens: '12,881,002',
    spend: '$302.15',
    latency: '1.25s',
    errors: '1.42%',
    errStyle: 'bg-danger/10 text-danger',
  },
  {
    initials: 'SB',
    plan: 'Standard Plan',
    model: 'Gemini 1.5 Flash',
    modelDot: 'bg-gold',
    tokens: '9,241,118',
    spend: '$96.20',
    latency: '0.38s',
    errors: '0.05%',
    errStyle: 'bg-success/10 text-success',
  },
  {
    initials: 'DP',
    plan: 'Enterprise Plan',
    model: 'Gemini 1.5 Pro',
    modelDot: 'bg-primary',
    tokens: '7,552,001',
    spend: '$174.80',
    latency: '0.91s',
    errors: '0.08%',
    errStyle: 'bg-success/10 text-success',
  },
]

const trafficBars = [40, 55, 45, 70, 62, 80, 58, 66, 48, 90, 60, 72, 52, 44, 38]

const anomalies = [
  {
    style: 'border-danger/20 bg-danger/5',
    icon: 'text-danger',
    title: 'Latency Spike: Golden Sands Estates',
    detail: 'Requests exceeding 1.2s timeout threshold in EU-West-3.',
  },
  {
    style: 'border-warning/20 bg-warning/5',
    icon: 'text-warning',
    title: 'Token Quota Warning: Marina Peak',
    detail: 'Approaching 90% of daily soft limit (Gemini Flash).',
  },
]

export default function AiUsagePage() {
  return (
    <Shell
      searchPlaceholder="Search operations, tenants, or logs..."
      userRole="Super Admin Access"
      hasNotification
    >
      <PageHeader
        title="AI Usage Monitoring"
        description="Real-time telemetry and Gemini token economics across 42 active tenants."
        actions={<RangeToggle />}
      />

      {/* Metric cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => {
          const Icon = m.icon
          return (
            <div key={m.label} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-start justify-between">
                <p className="max-w-[70%] text-xs font-semibold tracking-wide text-muted-foreground">
                  {m.label}
                </p>
                <Icon className={cn('size-5 text-muted-foreground', m.iconColor)} />
              </div>
              <p className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                {m.value}
              </p>
              <p className="mt-3 text-sm font-medium">{m.foot}</p>
            </div>
          )
        })}
      </div>

      {/* Token distribution + Compute health */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TokenDistribution />
        </div>

        <div className="flex flex-col rounded-2xl bg-primary p-6 text-primary-foreground">
          <h2 className="text-xl font-bold">Compute Health</h2>
          <p className="mt-1 text-sm text-primary-foreground/50">
            Global endpoint status
          </p>

          <div className="mt-6 flex flex-col gap-3">
            {regions.map((r) => (
              <div
                key={r.name}
                className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  <span className={cn('size-2 rounded-full', r.dot)} />
                  {r.name}
                </span>
                <span
                  className={cn(
                    'rounded px-2 py-0.5 text-xs font-semibold',
                    r.badge,
                  )}
                >
                  {r.uptime}
                </span>
              </div>
            ))}
          </div>

          <button className="mt-auto flex items-center justify-center gap-2 pt-6 text-sm font-semibold text-gold hover:opacity-80">
            View Full Telemetry <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Tenant API detail */}
      <div className="mt-6 rounded-2xl border border-border bg-card">
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-bold text-foreground">Tenant API Detail</h2>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted">
              <SlidersHorizontal className="size-4" />
              Filters
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted">
              <Download className="size-4" />
              Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-y border-border text-left text-xs font-semibold tracking-wide text-muted-foreground">
                <th className="px-6 py-3 font-semibold">TENANT NAME</th>
                <th className="px-6 py-3 font-semibold">ACTIVE MODEL</th>
                <th className="px-6 py-3 text-right font-semibold">TOTAL TOKENS</th>
                <th className="px-6 py-3 text-right font-semibold">DAILY SPEND</th>
                <th className="px-6 py-3 text-right font-semibold">AVG LATENCY</th>
                <th className="px-6 py-3 text-center font-semibold">ERRORS</th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              {apiRows.map((r) => (
                <tr key={r.initials} className="border-b border-border last:border-0">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-xs font-bold text-foreground">
                        {r.initials}
                      </div>
                      <span className="text-xs text-muted-foreground">{r.plan}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-foreground">
                      <span className={cn('size-2 rounded-full', r.modelDot)} />
                      {r.model}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-foreground">
                    {r.tokens}
                  </td>
                  <td className="px-6 py-4 text-right text-muted-foreground">
                    {r.spend}
                  </td>
                  <td className="px-6 py-4 text-right text-foreground">{r.latency}</td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={cn(
                        'inline-flex rounded px-2 py-1 text-xs font-semibold',
                        r.errStyle,
                      )}
                    >
                      {r.errors}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      aria-label="Row actions"
                      className="ml-auto flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted"
                    >
                      <MoreVertical className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between p-6">
          <p className="text-sm text-muted-foreground">
            Showing 1-5 of 42 active tenants
          </p>
          <div className="flex items-center gap-1">
            <button className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted">
              <ChevronLeft className="size-4" />
            </button>
            {['1', '2', '3'].map((p) => (
              <button
                key={p}
                className={cn(
                  'flex size-9 items-center justify-center rounded-lg text-sm font-medium',
                  p === '1'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted',
                )}
              >
                {p}
              </button>
            ))}
            <button className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted">
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Real-time traffic + anomalies */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            REAL-TIME TRAFFIC (MPS)
          </p>
          <div className="mt-6 flex h-32 items-end gap-2">
            {trafficBars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-muted-foreground/25"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-xs font-medium text-muted-foreground">
            <span>14:00</span>
            <span>NOW</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            ACTIVE ANOMALIES
          </p>
          <div className="mt-6 flex flex-col gap-4">
            {anomalies.map((a) => (
              <div
                key={a.title}
                className={cn('flex gap-3 rounded-xl border p-4', a.style)}
              >
                <AlertCircle className={cn('mt-0.5 size-5 shrink-0', a.icon)} />
                <div>
                  <p className="text-sm font-semibold text-foreground">{a.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{a.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  )
}
