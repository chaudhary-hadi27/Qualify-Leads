'use client'

import { useState } from 'react'
import { MoreHorizontal, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = ['All Users', 'Admins', 'Pending'] as const

type User = {
  initials: string
  avatar: string
  name: string
  email: string
  company: string
  plan: string
  role: string
  roleStyle: string
  status: string
  statusColor: string
  lastActive: string
  muted?: boolean
}

const users: User[] = [
  {
    initials: 'SM',
    avatar: 'bg-primary text-primary-foreground',
    name: 'Sarah Mansour',
    email: 's.mansour@emaar.ae',
    company: 'Emaar Properties',
    plan: 'ENTERPRISE PLAN',
    role: 'Tenant Admin',
    roleStyle: 'bg-muted text-foreground',
    status: 'Active',
    statusColor: 'text-success',
    lastActive: '2 mins ago',
  },
  {
    initials: 'AK',
    avatar: 'bg-gold/20 text-gold',
    name: 'Ahmed Khan',
    email: 'ahmed@damac.com',
    company: 'Damac Properties',
    plan: 'ENTERPRISE PLAN',
    role: 'VIP AGENT',
    roleStyle: 'border border-gold text-gold',
    status: 'Active',
    statusColor: 'text-success',
    lastActive: '4 hours ago',
  },
  {
    initials: 'JD',
    avatar: 'bg-muted text-foreground',
    name: 'Julianne Devis',
    email: 'j.devis@luxuryre.ae',
    company: 'Luxury Real Estate',
    plan: 'STANDARD PLAN',
    role: 'Agent',
    roleStyle: 'bg-muted text-foreground',
    status: 'Offline',
    statusColor: 'text-muted-foreground',
    lastActive: '3 days ago',
  },
  {
    initials: '?',
    avatar: 'bg-muted text-muted-foreground',
    name: 'Unknown User',
    email: 'revoked@deleted.com',
    company: 'N/A',
    plan: '',
    role: 'Restricted',
    roleStyle: 'bg-muted text-muted-foreground',
    status: 'Deactivated',
    statusColor: 'text-danger',
    lastActive: 'Expired',
    muted: true,
  },
  {
    initials: 'RB',
    avatar: 'bg-muted text-foreground',
    name: 'Robert Blake',
    email: 'r.blake@remax.ae',
    company: 'RE/MAX Dubai',
    plan: 'GROWTH PLAN',
    role: 'Agent',
    roleStyle: 'bg-muted text-foreground',
    status: 'Active',
    statusColor: 'text-success',
    lastActive: '2 hours ago',
  },
]

export function UsersTable() {
  const [active, setActive] = useState<(typeof tabs)[number]>('All Users')

  return (
    <div className="rounded-2xl border border-border bg-card">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={cn(
                'rounded-md px-4 py-1.5 text-sm font-medium transition-colors',
                active === t
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          Rows per page:
          <button className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 font-medium text-foreground hover:bg-muted">
            25 <ChevronDown className="size-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead>
            <tr className="border-y border-border bg-muted/40 text-left text-xs font-semibold tracking-wide text-muted-foreground">
              <th className="px-5 py-3 font-semibold">USER DETAILS</th>
              <th className="px-5 py-3 font-semibold">TENANT / COMPANY</th>
              <th className="px-5 py-3 font-semibold">ROLE</th>
              <th className="px-5 py-3 font-semibold">STATUS</th>
              <th className="px-5 py-3 font-semibold">LAST ACTIVE</th>
              <th className="px-5 py-3 text-right font-semibold">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.email}
                className={cn(
                  'border-b border-border last:border-0',
                  u.muted && 'opacity-60',
                )}
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-10 items-center justify-center rounded-full text-xs font-bold ${u.avatar}`}
                    >
                      {u.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{u.name}</p>
                      <p className="text-xs text-muted-foreground">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium text-foreground">{u.company}</p>
                  {u.plan && (
                    <p className="text-[11px] font-medium tracking-wide text-muted-foreground">
                      {u.plan}
                    </p>
                  )}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${u.roleStyle}`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-sm font-medium ${u.statusColor}`}
                  >
                    <span className="size-1.5 rounded-full bg-current" />
                    {u.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{u.lastActive}</td>
                <td className="px-5 py-4 text-right">
                  <button
                    aria-label="Row actions"
                    className="ml-auto flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted"
                  >
                    <MoreHorizontal className="size-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Showing 1-25 of 12,842 users
        </p>
        <div className="flex items-center gap-1">
          <button className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted">
            <ChevronLeft className="size-4" />
          </button>
          {['1', '2', '3', '…', '514'].map((p, i) => (
            <button
              key={i}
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
  )
}
