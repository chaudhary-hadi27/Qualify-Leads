import { Shell, PageHeader } from '@/components/dashboard/shell'
import { MrrChart } from '@/components/overview/mrr-chart'
import {
  TrendingUp,
  TrendingDown,
  Zap,
  AlertCircle,
  BadgeCheck,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react'

const stats = [
  {
    label: 'ACTIVE TENANTS',
    value: '1,248',
    delta: '+12%',
    deltaLabel: 'vs LY',
    trend: 'up' as const,
  },
  {
    label: 'TOTAL MRR',
    value: 'AED 425k',
    delta: '+8.4%',
    deltaLabel: 'vs LM',
    trend: 'up' as const,
  },
  {
    label: 'CHURN RATE',
    value: '1.2%',
    delta: '-0.3%',
    deltaLabel: 'health check',
    trend: 'down' as const,
  },
]

const tiers = [
  { label: 'Enterprise (Gold)', pct: 45, color: 'bg-gold', value: '45%', valueColor: 'text-gold' },
  { label: 'Growth Tier', pct: 38, color: 'bg-primary', value: '38%', valueColor: 'text-foreground' },
  { label: 'Starter Plan', pct: 17, color: 'bg-muted-foreground', value: '17%', valueColor: 'text-foreground' },
]

const agencies = [
  {
    name: 'Dubai Assets Real Estate',
    id: 'T-49210',
    initials: 'DA',
    plan: 'ENTERPRISE GOLD',
    planStyle: 'border border-gold text-gold',
    avatar: 'bg-primary text-primary-foreground',
    date: 'Oct 24, 2023',
    mrr: 'AED 12,500',
    status: 'Active',
    statusColor: 'text-success',
  },
  {
    name: 'Horizon Properties',
    id: 'T-49208',
    initials: 'HP',
    plan: 'GROWTH PLAN',
    planStyle: 'bg-primary text-primary-foreground',
    avatar: 'bg-muted text-foreground',
    date: 'Oct 23, 2023',
    mrr: 'AED 4,200',
    status: 'Active',
    statusColor: 'text-success',
  },
  {
    name: 'Marina Square L.L.C',
    id: 'T-49207',
    initials: 'MS',
    plan: 'ENTERPRISE GOLD',
    planStyle: 'border border-gold text-gold',
    avatar: 'bg-muted text-foreground',
    date: 'Oct 22, 2023',
    mrr: 'AED 18,900',
    status: 'Onboarding',
    statusColor: 'text-warning',
  },
  {
    name: 'Palm Views Real Estate',
    id: 'T-49205',
    initials: 'PV',
    plan: 'STARTER',
    planStyle: 'bg-muted-foreground text-white',
    avatar: 'bg-muted text-foreground',
    date: 'Oct 22, 2023',
    mrr: 'AED 1,850',
    status: 'Active',
    statusColor: 'text-success',
  },
]

export default function OverviewPage() {
  return (
    <Shell
      searchPlaceholder="Search tenants, transactions, or logs..."
      userRole="SUPER-ADMIN"
      hasNotification
    >
      <PageHeader
        title="System Overview"
        description="Platform-wide performance and operational health metrics."
      />

      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground">
              {s.label}
            </p>
            <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
              {s.value}
            </p>
            <p
              className={`mt-4 flex items-center gap-1 text-sm font-medium ${
                s.trend === 'up' ? 'text-success' : 'text-danger'
              }`}
            >
              {s.trend === 'up' ? (
                <TrendingUp className="size-4" />
              ) : (
                <TrendingDown className="size-4" />
              )}
              {s.delta}{' '}
              <span className="text-muted-foreground">{s.deltaLabel}</span>
            </p>
          </div>
        ))}

        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            TOTAL LEADS
          </p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
            85,412
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Zap className="size-4 text-gold" />
            <span className="font-medium text-foreground">24k</span> processed
            via AI
          </p>
        </div>

        <div className="rounded-2xl border border-gold bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-gold">
            AI TOKEN COST
          </p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">
            AED 4.2k
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-danger">
            <AlertCircle className="size-4" />
            <span className="font-semibold">92% budget</span> used
          </p>
        </div>
      </div>

      {/* Chart + Tier distribution */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MrrChart />
        </div>
        <div className="flex flex-col rounded-2xl border border-border bg-card p-6">
          <h2 className="text-xl font-bold text-foreground">Tier Distribution</h2>
          <div className="mt-6 flex flex-col gap-6">
            {tiers.map((t) => (
              <div key={t.label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{t.label}</span>
                  <span className={`font-semibold ${t.valueColor}`}>{t.value}</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${t.color}`}
                    style={{ width: `${t.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-8">
            <div className="flex items-center gap-3 rounded-xl bg-muted p-4">
              <BadgeCheck className="size-8 text-success" />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Operational Health
                </p>
                <p className="text-xs font-semibold tracking-wide text-success">
                  SYSTEM ALL GREEN
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recently signed up agencies */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">
            Recently Signed Up Agencies
          </h2>
          <button className="flex items-center gap-1 text-sm font-semibold text-gold hover:opacity-80">
            View All <ChevronRight className="size-4" />
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs font-medium tracking-wide text-muted-foreground">
                <th className="pb-3 font-medium">Agency Name</th>
                <th className="pb-3 font-medium">Plan Type</th>
                <th className="pb-3 font-medium">Signup Date</th>
                <th className="pb-3 font-medium">MRR Contribution</th>
                <th className="pb-3 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {agencies.map((a) => (
                <tr key={a.id} className="border-b border-border last:border-0">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex size-9 items-center justify-center rounded-lg text-xs font-bold ${a.avatar}`}
                      >
                        {a.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{a.name}</p>
                        <p className="text-xs text-muted-foreground">ID: {a.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <span
                      className={`inline-flex rounded px-2 py-1 text-[11px] font-bold tracking-wide ${a.planStyle}`}
                    >
                      {a.plan}
                    </span>
                  </td>
                  <td className="py-4 text-muted-foreground">{a.date}</td>
                  <td className="py-4 font-medium text-foreground">{a.mrr}</td>
                  <td className="py-4 text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 text-sm font-medium ${a.statusColor}`}
                    >
                      <span className="size-1.5 rounded-full bg-current" />
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing 4 of 1,248 total agencies
          </p>
          <div className="flex gap-2">
            <button className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted">
              <ChevronLeft className="size-4" />
            </button>
            <button className="flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted">
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Shell>
  )
}
