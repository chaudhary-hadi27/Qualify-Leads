'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Download, Save, Check, ChevronRight, Shield, Bell, Globe, MoreVertical } from 'lucide-react'

export default function SettingsPage() {
  const [members, setMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/dashboard/overview')
      .then((res) => res.json())
      .then(() => {
        setMembers([
          { id: 1, name: 'Zayed Al Mansoori', email: 'admin@dubaihq.ae', role: 'OWNER', lastActive: 'Online now' },
          { id: 2, name: 'Sarah Jenkins', email: 'agent@dubaihq.ae', role: 'AGENT', lastActive: '2 hours ago' },
        ])
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout>
      <div className="space-y-8 p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="mb-2 text-4xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Manage your agency&apos;s subscription, integrations, and team members.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-foreground hover:bg-muted">
              <Download className="h-4 w-4" /> Export Data
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground hover:bg-primary/90">
              <Save className="h-4 w-4" /> Save Changes
            </button>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-1">
            <div className="space-y-4 rounded-lg border border-border bg-sidebar p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-gold">Premium</span>
                <Check className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Elite Agency Plan</h3>
                <p className="mt-2 text-sm text-muted-foreground">Unrestricted access to Layla AI&apos;s premium prospecting tools and global real estate data.</p>
              </div>
              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Seat Usage</span>
                  <span className="font-semibold text-foreground">12 of 15 seats used</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button className="flex w-full items-center justify-between rounded-lg border border-border bg-card p-3 hover:bg-muted">
                <div className="flex items-center gap-2 text-foreground"><Shield className="h-5 w-5" /><span>Security & MFA</span></div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
              <button className="flex w-full items-center justify-between rounded-lg border border-border bg-card p-3 hover:bg-muted">
                <div className="flex items-center gap-2 text-foreground"><Bell className="h-5 w-5" /><span>Alert Preferences</span></div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
              <button className="flex w-full items-center justify-between rounded-lg border border-border bg-card p-3 hover:bg-muted">
                <div className="flex items-center gap-2 text-foreground"><Globe className="h-5 w-5" /><span>Language & Locale</span></div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-card xl:col-span-2">
            <div className="flex items-center justify-between border-b border-border p-6">
              <h2 className="text-2xl font-bold text-foreground">Team Members</h2>
              <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Invite Member</button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Last Active</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? <tr><td colSpan={4} className="px-6 py-8 text-sm text-muted-foreground">Loading team members…</td></tr> : members.map((member) => (
                  <tr key={member.id} className="border-b border-border last:border-0">
                    <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{member.name.split(' ').map((n: string) => n[0]).join('')}</div><div><p className="font-medium text-foreground">{member.name}</p><p className="text-xs text-muted-foreground">{member.email}</p></div></div></td>
                    <td className="px-6 py-4"><span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">{member.role}</span></td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{member.lastActive}</td>
                    <td className="px-6 py-4 text-center"><button className="text-muted-foreground hover:text-foreground"><MoreVertical className="h-4 w-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
