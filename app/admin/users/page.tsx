import { Shell, PageHeader } from '@/components/dashboard/shell'
import { UsersTable } from '@/components/users/users-table'
import {
  SlidersHorizontal,
  UserPlus,
  TrendingUp,
  Building2,
  AlertCircle,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react'

export default function UsersPage() {
  return (
    <Shell
      searchPlaceholder="Search all users across all tenants..."
      userRole="SUPER-ADMIN"
      hasNotification
    >
      <PageHeader
        title="Support & User Management"
        description="Manage global user accounts, reset credentials, and monitor tenant assignments."
        actions={
          <>
            <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted">
              <SlidersHorizontal className="size-4" />
              Filter View
            </button>
            <button className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
              <UserPlus className="size-4" />
              Provision User
            </button>
          </>
        }
      />

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            TOTAL USERS
          </p>
          <p className="mt-3 flex items-center gap-2 text-3xl font-bold tracking-tight text-foreground">
            12,842
            <span className="flex items-center gap-0.5 text-sm font-medium text-success">
              <TrendingUp className="size-4" />
              +4%
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            ACTIVE TENANTS
          </p>
          <p className="mt-3 flex items-center gap-2 text-3xl font-bold tracking-tight text-foreground">
            482
            <span className="flex items-center gap-1 text-sm font-medium text-gold">
              <Building2 className="size-4" />
              Across Dubai
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            SECURITY FLAGS
          </p>
          <p className="mt-3 flex items-center gap-2 text-3xl font-bold tracking-tight text-danger">
            12
            <span className="flex items-center gap-1 text-sm font-medium text-danger">
              <AlertCircle className="size-4" />
              Action Required
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            PENDING RESETS
          </p>
          <p className="mt-3 flex items-center justify-between text-3xl font-bold tracking-tight text-foreground">
            24
            <button className="text-sm font-medium text-foreground underline underline-offset-2 hover:text-gold">
              Process All
            </button>
          </p>
        </div>
      </div>

      {/* Users table */}
      <div className="mt-6">
        <UsersTable />
      </div>

      {/* Bottom cards */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col rounded-2xl bg-primary p-8 text-primary-foreground">
          <div className="flex size-11 items-center justify-center rounded-xl bg-gold/20 text-gold">
            <ShieldCheck className="size-5" />
          </div>
          <h3 className="mt-6 text-2xl font-bold">Global Security Protocol</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/50">
            Layla AI administrators can force global password resets or
            multi-factor authentication requirements for entire tenants during
            security audits.
          </p>
          <button className="mt-6 w-fit rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground hover:opacity-90">
            Update Security Policies
          </button>
        </div>

        <div className="flex flex-col rounded-2xl border border-border bg-card p-8">
          <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-foreground">
            <HelpCircle className="size-5" />
          </div>
          <h3 className="mt-6 text-2xl font-bold text-foreground">
            Internal Support Desk
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Need assistance with a specific tenant escalation? Our engineering
            team is available 24/7 for super-admin level troubleshooting.
          </p>
          <div className="mt-6 flex items-center gap-3 text-sm font-medium">
            <a href="#" className="text-foreground underline underline-offset-2 hover:text-gold">
              Open Support Ticket
            </a>
            <span className="text-muted-foreground">•</span>
            <a href="#" className="text-foreground underline underline-offset-2 hover:text-gold">
              Documentation
            </a>
          </div>
        </div>
      </div>
    </Shell>
  )
}
