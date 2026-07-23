import { Shell, PageHeader } from '@/components/dashboard/shell'
import { TenantsView } from '@/components/tenants/tenants-view'
import { SlidersHorizontal, Download, TrendingUp } from 'lucide-react'

export default function TenantsPage() {
  return (
    <Shell
      searchPlaceholder="Search tenants by name, ID or domain..."
      userRole="SUPER ADMIN"
      hasNotification
    >
      <PageHeader
        title="Tenant Management"
        description="Manage 142 active enterprise tenants across Dubai sectors."
        actions={
          <>
            <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted">
              <SlidersHorizontal className="size-4" />
              Filter
            </button>
            <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted">
              <Download className="size-4" />
              Export
            </button>
          </>
        }
      />

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            TOTAL MRR
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            $412,850
          </p>
          <p className="mt-3 flex items-center gap-1 text-sm font-medium text-success">
            <TrendingUp className="size-4" />
            +12.4% this month
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            ACTIVE SEATS
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            8,241
          </p>
          <p className="mt-3 text-sm text-muted-foreground">Capacity: 12,000</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            AVG. HEALTH
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            94.2%
          </p>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-gold" style={{ width: '94%' }} />
          </div>
        </div>
        <div className="rounded-2xl border border-border border-l-4 border-l-danger bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            PAST DUE
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-danger">7</p>
          <p className="mt-3 text-sm font-medium text-danger">Needs attention</p>
        </div>
      </div>

      {/* Tenant table + details */}
      <div className="mt-6">
        <TenantsView />
      </div>
    </Shell>
  )
}
