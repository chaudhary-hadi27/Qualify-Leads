'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Plus, ChevronDown, MoreVertical, Filter } from 'lucide-react'

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([])
  const [selectedLead, setSelectedLead] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/dashboard/leads')
      .then((res) => res.json())
      .then((json) => {
        setLeads(json.leads ?? [])
        setSelectedLead(json.leads?.[0] ?? null)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout>
      <div className="flex h-full">
        <div className="flex-1 overflow-auto border-r border-border p-8">
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="mb-2 text-4xl font-bold text-foreground">Leads</h1>
                <p className="text-muted-foreground">Manage and qualify your high-net-worth real estate prospects.</p>
              </div>
              <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                <Plus className="h-5 w-5" />
                Add Lead
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1">
                <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input type="text" placeholder="Filter by name..." className="w-full rounded-lg border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <select className="rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground">
                <option>Intent</option>
                <option>Buying</option>
                <option>Renting</option>
                <option>Selling</option>
              </select>
              <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground hover:bg-muted">
                Qualified <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-hidden rounded-lg border border-border bg-card">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Prospect Name</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Budget</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Qualification</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Agent</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? <tr><td colSpan={7} className="px-6 py-8 text-sm text-muted-foreground">Loading leads…</td></tr> : leads.map((lead) => (
                    <tr key={lead.id} className="cursor-pointer border-b border-border transition-colors hover:bg-muted/30" onClick={() => setSelectedLead(lead)}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={lead.image} alt={lead.name} className="h-8 w-8 rounded-full" />
                          <div>
                            <p className="font-medium text-foreground">{lead.name}</p>
                            <p className="text-xs text-muted-foreground">{lead.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">{lead.phone}</td>
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{lead.budget}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{lead.location}</td>
                      <td className="px-6 py-4"><span className="rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold">{lead.qualification}</span></td>
                      <td className="px-6 py-4 text-sm text-foreground">{lead.agentName}</td>
                      <td className="px-6 py-4 text-center"><button className="text-muted-foreground hover:text-foreground"><MoreVertical className="h-4 w-4" /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {selectedLead && (
          <div className="w-80 overflow-auto border-l border-border bg-card">
            <div className="space-y-6 p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <img src={selectedLead.image} alt={selectedLead.name} className="h-16 w-16 rounded-full" />
                  <button className="text-muted-foreground hover:text-foreground">×</button>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">{selectedLead.name}</h2>
                  <p className="text-sm text-muted-foreground">Lead profile • {selectedLead.status}</p>
                </div>
              </div>

              <div className="rounded-lg bg-muted/50 p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Qualifying Intent</h3>
                  <span className="rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold">{selectedLead.qualification}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="mb-1 text-xs text-muted-foreground">BUDGET</p><p className="font-semibold text-foreground">{selectedLead.budget}</p></div>
                  <div><p className="mb-1 text-xs text-muted-foreground">INTENT</p><p className="font-semibold text-foreground">{selectedLead.intent}</p></div>
                  <div><p className="mb-1 text-xs text-muted-foreground">LOCATION</p><p className="font-semibold text-foreground">{selectedLead.location}</p></div>
                  <div><p className="mb-1 text-xs text-muted-foreground">PHONE</p><p className="font-semibold text-foreground">{selectedLead.phone}</p></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
