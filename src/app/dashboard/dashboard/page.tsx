'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { MetricCard } from '@/components/dashboard/metric-card'
import { LeadsChart } from '@/components/dashboard/leads-chart'
import { LeadsByIntentChart } from '@/components/dashboard/leads-by-intent-chart'
import { Plus } from 'lucide-react'

export default function DashboardPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/dashboard/overview')
      .then((res) => res.json())
      .then((json) => setData(json))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <DashboardLayout><div className="p-8 text-muted-foreground">Loading live dashboard data…</div></DashboardLayout>
  }

  const metrics = data?.metrics
  const leads = data?.recentLeads ?? []

  return (
    <DashboardLayout>
      <div className="p-8 space-y-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="mb-2 text-4xl font-bold text-foreground">Performance Overview</h1>
            <p className="text-muted-foreground">Live metrics from your connected tenant workspace.</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Plus className="h-5 w-5" />
            Register New Lead
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <MetricCard label="Total Leads" value={metrics?.totalLeads?.toLocaleString() ?? 0} change={12} />
          <MetricCard label="Qualified Leads" value={metrics?.qualifiedLeads ?? 0} highlight="gold" change={18} changeLabel="this month" />
          <MetricCard label="Conversion Rate" value="68%" />
          <MetricCard label="Active Chats" value={metrics?.activeChats ?? 0} withIndicator />
          <MetricCard label="Active Tenants" value={metrics?.activeTenants ?? 0} highlight="gold" />
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <LeadsChart data={[{ month: 'Mon', organic: 380, ai: 260 }, { month: 'Tue', organic: 310, ai: 235 }, { month: 'Wed', organic: 260, ai: 240 }, { month: 'Thu', organic: 330, ai: 270 }, { month: 'Fri', organic: 290, ai: 250 }, { month: 'Sat', organic: 220, ai: 200 }, { month: 'Sun', organic: 360, ai: 280 }]} />
          </div>
          <div>
            <LeadsByIntentChart data={[{ name: 'Buying', value: 54 }, { name: 'Renting', value: 32 }, { name: 'Selling', value: 14 }]} />
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">Recent Leads</h2>
            <a href="/dashboard/leads" className="text-sm font-medium text-primary hover:text-primary/80">View All Leads</a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Lead Details</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Budget</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Preferred Location</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Intent</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Score</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead: any) => (
                  <tr key={lead.id} className="border-b border-border transition-colors hover:bg-muted/50">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                          {lead.name.split(' ').map((n: string) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{lead.name}</p>
                          <p className="text-xs text-muted-foreground">{lead.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 font-medium text-foreground">{lead.budget}</td>
                    <td className="px-4 py-4 text-foreground">{lead.location}</td>
                    <td className="px-4 py-4"><span className="rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold">{lead.intent}</span></td>
                    <td className="px-4 py-4 font-bold text-foreground">{lead.score}</td>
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
