import { Shell, PageHeader } from '@/components/dashboard/shell'
import { GlobalTraffic } from '@/components/system-health/global-traffic'
import {
  MessageSquare,
  CreditCard,
  BrainCircuit,
  Database,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react'

const services = [
  {
    icon: MessageSquare,
    caption: 'WHATSAPP WEBHOOK',
    title: 'Twilio Engine',
    status: 'OPERATIONAL',
    statusStyle: 'border-success/30 bg-success/10 text-success',
    footer: (
      <div className="flex items-end justify-between text-sm">
        <span className="text-muted-foreground">
          Latency:
          <br />
          142ms
        </span>
        <span className="text-right">
          <span className="font-bold text-success">99.9%</span>
          <br />
          <span className="font-semibold text-success">Uptime</span>
        </span>
      </div>
    ),
  },
  {
    icon: CreditCard,
    caption: 'PADDLE WEBHOOK',
    title: 'Payment Gateway',
    status: 'DEGRADED',
    statusStyle: 'border-warning/30 bg-warning/10 text-warning',
    footer: (
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Latency: 1.2s</span>
        <span className="font-semibold text-warning">Unstable Sync</span>
      </div>
    ),
  },
  {
    icon: BrainCircuit,
    caption: 'AI API STATUS',
    title: 'Layla Core LLM',
    status: 'OPERATIONAL',
    statusStyle: 'border-success/30 bg-success/10 text-success',
    footer: (
      <div className="flex items-end justify-between text-sm">
        <span className="text-muted-foreground">
          Avg Response:
          <br />
          0.8s
        </span>
        <span className="text-right">
          <span className="font-semibold text-success">Health Score:</span>
          <br />
          <span className="font-bold text-success">98</span>
        </span>
      </div>
    ),
  },
  {
    icon: Database,
    caption: 'PRIMARY DATABASE',
    title: 'Tenant Storage',
    status: 'CRITICAL',
    statusStyle: 'border-danger/30 bg-danger/10 text-danger',
    footer: (
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Connections: 890</span>
        <span className="font-semibold text-danger">IO Bursting</span>
      </div>
    ),
  },
]

const logs = [
  {
    severity: 'CRITICAL',
    style: 'bg-danger/10 text-danger',
    time: '14:22:15.092',
    title: 'Paddle_Sync_Timeout',
    detail: 'Failed to verify signature for transaction ID: P-8291...',
  },
  {
    severity: 'WARNING',
    style: 'bg-warning/10 text-warning',
    time: '14:18:44.221',
    title: 'AI_Rate_Limit_Warning',
    detail: "Tenant 'DubaiProperties_HQ' approaching API quot...",
  },
  {
    severity: 'INFO',
    style: 'bg-muted text-muted-foreground',
    time: '14:15:02.880',
    title: 'Database_Index_Optimized',
    detail: "Automated maintenance task: Vacuum finished on '...",
  },
  {
    severity: 'CRITICAL',
    style: 'bg-danger/10 text-danger',
    time: '14:12:30.115',
    title: 'WhatsApp_Auth_Failure',
    detail: 'Twilio Access Token rejected. Authentication hands...',
  },
  {
    severity: 'WARNING',
    style: 'bg-warning/10 text-warning',
    time: '14:05:12.662',
    title: 'Late_Webhook_Ingestion',
    detail: 'Paddle webhook event processed after 3 retries (D...',
  },
]

export default function SystemHealthPage() {
  return (
    <Shell
      searchPlaceholder="Search system events..."
      userRole="SUPER ADMIN"
    >
      <PageHeader
        title="System Health"
        description="Live operational status across core engine components and external integrations."
        actions={
          <>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm">
              <span className="size-2 rounded-full bg-success" />
              <span className="text-foreground">Last updated: Just now</span>
            </div>
            <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground hover:bg-muted">
              <RefreshCw className="size-4" />
              Force Sync
            </button>
          </>
        }
      />

      {/* Status cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((s) => {
          const Icon = s.icon
          return (
            <div
              key={s.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-5" />
                </div>
                <span
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-bold tracking-wide ${s.statusStyle}`}
                >
                  {s.status}
                </span>
              </div>
              <p className="mt-6 text-xs font-semibold tracking-wide text-muted-foreground">
                {s.caption}
              </p>
              <p className="mt-1 text-2xl font-bold leading-tight text-foreground">
                {s.title}
              </p>
              <div className="mt-5 border-t border-border pt-4">{s.footer}</div>
            </div>
          )
        })}
      </div>

      {/* Traffic + Error log */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <GlobalTraffic />
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">Error Log</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Recent failed transactions and debug info.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted">
                All Severity <ChevronDown className="size-4" />
              </button>
              <button className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted">
                Export CSV
              </button>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs font-medium tracking-wide text-muted-foreground">
                  <th className="pb-3 font-medium">Severity</th>
                  <th className="pb-3 font-medium">Timestamp</th>
                  <th className="pb-3 font-medium">Error Message</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((l, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="py-4 pr-4 align-top">
                      <span
                        className={`inline-flex rounded px-2 py-1 text-[11px] font-bold tracking-wide ${l.style}`}
                      >
                        {l.severity}
                      </span>
                    </td>
                    <td className="py-4 pr-4 align-top font-medium text-foreground">
                      {l.time}
                    </td>
                    <td className="py-4 align-top">
                      <p className="font-semibold text-foreground">{l.title}</p>
                      <p className="mt-0.5 text-muted-foreground">{l.detail}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing last 20 events from the past hour.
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
      </div>
    </Shell>
  )
}
