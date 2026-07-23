'use client'

import { X, CheckCircle2, LogIn } from 'lucide-react'

const billing = [
  { id: '#2024-03', date: 'Paid on Mar 01, 2024', amount: '$12,500' },
  { id: '#2024-02', date: 'Paid on Feb 01, 2024', amount: '$12,500' },
]

const meta = [
  { label: 'Domain', value: 'emaar.com' },
  { label: 'Tenant ID', value: 'T-482-EMAAR' },
  { label: 'Location', value: 'Downtown Dubai' },
]

export function TenantDetails({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full flex-col overflow-y-auto bg-card">
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <h2 className="text-xl font-bold text-foreground">Tenant Details</h2>
        <button
          onClick={onClose}
          aria-label="Close panel"
          className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="flex flex-col gap-6 p-6">
        {/* Identity */}
        <div className="flex items-start gap-4">
          <div className="flex size-14 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">
            ER
          </div>
          <div>
            <p className="text-lg font-bold text-foreground">Emaar Properties</p>
            <p className="text-sm text-muted-foreground">
              Joined Oct 2023 • Elite Plan
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-success">
              <CheckCircle2 className="size-4" />
              Enterprise Verified
            </p>
          </div>
        </div>

        {/* Stat boxes */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-muted p-4">
            <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">
              TOTAL AI CALLS
            </p>
            <p className="mt-1 text-lg font-bold text-foreground">1.2M / mo</p>
          </div>
          <div className="rounded-xl bg-muted p-4">
            <p className="text-[11px] font-semibold tracking-wide text-muted-foreground">
              LEADS GENERATED
            </p>
            <p className="mt-1 text-lg font-bold text-foreground">24,500</p>
          </div>
        </div>

        {/* Primary contact */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            PRIMARY CONTACT
          </p>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-muted text-xs font-bold text-foreground">
                SJ
              </div>
              <div>
                <p className="font-semibold text-foreground">Sarah Jenkins</p>
                <p className="text-xs text-muted-foreground">
                  Director of Operations
                </p>
              </div>
            </div>
            <button className="text-sm font-semibold text-gold hover:opacity-80">
              Email
            </button>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-col gap-3">
          {meta.map((m) => (
            <div key={m.label} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{m.label}</span>
              <span className="font-medium text-foreground">{m.value}</span>
            </div>
          ))}
        </div>

        {/* Billing */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            BILLING HISTORY
          </p>
          <div className="mt-3 flex flex-col gap-3">
            {billing.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-xl border border-border p-4"
              >
                <div>
                  <p className="font-semibold text-foreground">Invoice {b.id}</p>
                  <p className="text-xs text-muted-foreground">{b.date}</p>
                </div>
                <p className="font-bold text-foreground">{b.amount}</p>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full text-center text-sm font-semibold text-gold hover:opacity-80">
            View all invoices
          </button>
        </div>

        {/* Actions */}
        <div className="mt-2 flex flex-col gap-3">
          <button className="flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">
            <LogIn className="size-4" />
            Impersonate Agency
          </button>
          <button className="rounded-xl border border-border py-3 text-sm font-semibold text-foreground hover:bg-muted">
            Edit Permissions
          </button>
        </div>
      </div>
    </div>
  )
}
