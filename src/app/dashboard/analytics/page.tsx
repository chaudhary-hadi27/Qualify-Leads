'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ChevronDown, FileText } from 'lucide-react'

const COLORS = ['#1a1f3a', '#d4a574', '#6a7a9a']

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/dashboard/overview')
      .then((res) => res.json())
      .then((json) => {
        setStats([
          { label: 'Total Leads', value: json.metrics?.totalLeads ?? 0, change: '+12%' },
          { label: 'Qualified Leads', value: json.metrics?.qualifiedLeads ?? 0, change: '+18%' },
          { label: 'Active Chats', value: json.metrics?.activeChats ?? 0, change: '+7%' },
          { label: 'Active Tenants', value: json.metrics?.activeTenants ?? 0, change: '+4%' },
        ])
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout>
      <div className="space-y-8 p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="mb-2 text-4xl font-bold text-foreground">Analytics</h1>
            <p className="text-muted-foreground">Track your agency performance and lead conversion metrics.</p>
          </div>
          <div className="flex items-center gap-3">
            <select className="rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground">
              <option>Last 30 Days</option>
              <option>Last 7 Days</option>
            </select>
            <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground hover:bg-muted">
              <FileText className="h-4 w-4" /> Export
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {loading ? <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">Loading analytics…</div> : stats.map((metric) => (
            <div key={metric.label} className="rounded-xl border border-border bg-card p-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{metric.label}</p>
              <h3 className="text-3xl font-bold text-foreground">{metric.value}</h3>
              <p className="mt-2 text-xs text-muted-foreground">{metric.change}</p>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-6 text-2xl font-bold text-foreground">Conversion Funnel</h2>
          <div className="space-y-6">
            {[
              { stage: 'Total Inbound', value: 1012, description: 'Organic and paid sources' },
              { stage: 'Engaged', value: 849, description: 'Initial AI screening passed' },
              { stage: 'Qualified', value: 856, description: 'Ready for broker handoff' },
            ].map((stage, index) => (
              <div key={stage.stage} className="space-y-2">
                <div className="mb-2 flex items-center justify-between">
                  <div><h3 className="font-semibold text-foreground">{stage.stage}</h3><p className="text-sm text-muted-foreground">{stage.description}</p></div>
                  <span className="text-2xl font-bold text-foreground">{stage.value}</span>
                </div>
                <div className="h-8 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full" style={{ width: `${100 - index * 15}%`, backgroundColor: COLORS[index] }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Lead Flow</h2>
              <button className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-foreground hover:bg-muted"><ChevronDown className="h-4 w-4" /> View</button>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={[{ month: 'Mon', conversion: 170 }, { month: 'Tue', conversion: 230 }, { month: 'Wed', conversion: 182 }, { month: 'Thu', conversion: 260 }, { month: 'Fri', conversion: 320 }, { month: 'Sat', conversion: 240 }, { month: 'Sun', conversion: 280 }]}> 
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3a5a" />
                <XAxis dataKey="month" stroke="#a0a8b8" />
                <YAxis stroke="#a0a8b8" />
                <Tooltip />
                <Bar dataKey="conversion" fill="#d4a574" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-2xl font-bold text-foreground">AI Insights</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">High-scoring buyers in Palm Jumeirah convert 4.2x faster than the market average when the AI assistant handles the first response.</p>
            <button className="mt-6 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">View Strategy</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
