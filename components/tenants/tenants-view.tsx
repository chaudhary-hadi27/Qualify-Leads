'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TenantDetails } from './tenant-details'

type Tenant = {
  initials: string
  avatar: string
  name: string
  domain: string
  plan: string
  planStyle: string
  status: string
  statusColor: string
  seats: string
  connected: boolean
  mrr: string
  lastActive: string
}

const planStyles: Record<string, string> = {
  ELITE: 'border border-gold text-gold',
  GROWTH: 'border border-border text-muted-foreground',
  STARTER: 'border border-border text-muted-foreground',
}

const tenants: Tenant[] = [
  {
    initials: 'ER',
    avatar: 'bg-primary text-primary-foreground',
    name: 'Emaar Properties PJSC',
    domain: 'emaar.com',
    plan: 'ELITE',
    planStyle: planStyles.ELITE,
    status: 'Active',
    statusColor: 'text-success',
    seats: '1,240 / 1,500',
    connected: true,
    mrr: '$12,500',
    lastActive: '2m ago',
  },
  {
    initials: 'DX',
    avatar: 'bg-muted text-foreground',
    name: 'Damac Properties',
    domain: 'damac.ae',
    plan: 'GROWTH',
    planStyle: planStyles.GROWTH,
    status: 'Trial',
    statusColor: 'text-warning',
    seats: '45 / 50',
    connected: false,
    mrr: '$0',
    lastActive: '14h ago',
  },
  {
    initials: 'NM',
    avatar: 'bg-primary text-primary-foreground',
    name: 'Nakheel Group',
    domain: 'nakheel.com',
    plan: 'ELITE',
    planStyle: planStyles.ELITE,
    status: 'Past Due',
    statusColor: 'text-danger',
    seats: '850 / 1,000',
    connected: true,
    mrr: '$8,200',
    lastActive: '1d ago',
  },
  {
    initials: 'SO',
    avatar: 'bg-muted text-foreground',
    name: 'Sobha Realty',
    domain: 'sobha.com',
    plan: 'GROWTH',
    planStyle: planStyles.GROWTH,
    status: 'Active',
    statusColor: 'text-success',
    seats: '120 / 200',
    connected: true,
    mrr: '$2,400',
    lastActive: '5m ago',
  },
  {
    initials: 'ME',
    avatar: 'bg-muted text-foreground',
    name: 'Meraas Holding',
    domain: 'meraas.ae',
    plan: 'ELITE',
    planStyle: planStyles.ELITE,
    status: 'Active',
    statusColor: 'text-success',
    seats: '540 / 1000',
    connected: true,
    mrr: '$7,800',
    lastActive: '1h ago',
  },
  {
    initials: 'AZ',
    avatar: 'bg-muted text-foreground',
    name: 'Azizi Developments',
    domain: 'azizidevelopments.com',
    plan: 'STARTER',
    planStyle: planStyles.STARTER,
    status: 'Canceled',
    statusColor: 'text-muted-foreground',
    seats: '0 / 10',
    connected: false,
    mrr: '$0',
    lastActive: '12d ago',
  },
  {
    initials: 'BI',
    avatar: 'bg-muted text-foreground',
    name: 'Binghatti Developers',
    domain: 'binghatti.com',
    plan: 'GROWTH',
    planStyle: planStyles.GROWTH,
    status: 'Active',
    statusColor: 'text-success',
    seats: '180 / 200',
    connected: true,
    mrr: '$2,400',
    lastActive: '3h ago',
  },
]

export function TenantsView() {
  const [open, setOpen] = useState(true)

  return (
    <div className={cn('transition-all', open && 'xl:pr-[400px]')}>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-xs font-semibold tracking-wide text-muted-foreground">
                <th className="px-6 py-4 font-semibold">Agency Name</th>
                <th className="px-6 py-4 font-semibold">Plan</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Seats</th>
                <th className="px-6 py-4 font-semibold">WhatsApp</th>
                <th className="px-6 py-4 font-semibold">MRR</th>
                <th className="px-6 py-4 font-semibold">Last Active</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((t) => (
                <tr
                  key={t.name}
                  onClick={() => setOpen(true)}
                  className="cursor-pointer border-b border-border last:border-0 hover:bg-muted/40"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex size-9 items-center justify-center rounded-lg text-xs font-bold ${t.avatar}`}
                      >
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.domain}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded px-2.5 py-1 text-[11px] font-bold tracking-wide ${t.planStyle}`}
                    >
                      {t.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 text-sm font-medium ${t.statusColor}`}
                    >
                      <span className="size-1.5 rounded-full bg-current" />
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{t.seats}</td>
                  <td className="px-6 py-4">
                    {t.connected ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
                        <CheckCircle2 className="size-4" />
                        Connected
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-danger">
                        <XCircle className="size-4" />
                        Disconnected
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 font-semibold text-foreground">{t.mrr}</td>
                  <td className="px-6 py-4 text-muted-foreground">{t.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over details panel */}
      {open && (
        <button
          aria-label="Close details"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-black/30 xl:hidden"
        />
      )}
      <div
        className={cn(
          'fixed right-0 top-0 z-40 h-screen w-full max-w-sm border-l border-border shadow-xl transition-transform duration-300',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <TenantDetails onClose={() => setOpen(false)} />
      </div>
    </div>
  )
}
