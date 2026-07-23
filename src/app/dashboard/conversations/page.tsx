'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { X, Send } from 'lucide-react'

export default function ConversationsPage() {
  const [conversations, setConversations] = useState<any[]>([])
  const [selectedConv, setSelectedConv] = useState<any | null>(null)
  const [messageInput, setMessageInput] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/dashboard/conversations')
      .then((res) => res.json())
      .then((json) => {
        setConversations(json.conversations ?? [])
        setSelectedConv(json.conversations?.[0] ?? null)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout>
      <div className="flex h-full">
        <div className="w-80 overflow-auto border-r border-border bg-muted/30">
          {loading ? <div className="p-4 text-sm text-muted-foreground">Loading conversations…</div> : conversations.map((conv) => (
            <button key={conv.id} onClick={() => setSelectedConv(conv)} className={`w-full border-b border-border p-4 text-left transition-colors ${selectedConv?.id === conv.id ? 'bg-muted' : 'hover:bg-muted/50'}`}>
              <p className="mb-1 font-semibold text-foreground">{conv.leadName}</p>
              <p className="text-xs text-muted-foreground">{conv.leadProfile}</p>
            </button>
          ))}
        </div>

        {selectedConv && (
          <div className="flex flex-1 flex-col bg-background">
            <div className="flex items-center justify-between border-b border-border bg-card p-6">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-foreground">{selectedConv.leadName}</h2>
                <p className="text-sm text-muted-foreground">{selectedConv.leadProfile}</p>
              </div>
              <button className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>

            <div className="border-b border-border bg-muted/50 p-6">
              <div className="grid gap-4 md:grid-cols-4">
                <div><p className="mb-1 text-xs text-muted-foreground">BUDGET</p><p className="font-semibold text-foreground">{selectedConv.budget}</p></div>
                <div><p className="mb-1 text-xs text-muted-foreground">INTENT</p><p className="font-semibold text-foreground">{selectedConv.intent}</p></div>
                <div><p className="mb-1 text-xs text-muted-foreground">LOCATION</p><p className="font-semibold text-foreground">{selectedConv.location}</p></div>
                <div><p className="mb-1 text-xs text-muted-foreground">MOVE-IN</p><p className="font-semibold text-foreground">{selectedConv.moveIn}</p></div>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-auto p-6">
              {selectedConv.messages.map((msg: any) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs rounded-lg px-4 py-3 ${msg.sender === 'user' ? 'border border-green-500/30 bg-green-500/20 text-green-300' : 'border border-border bg-card text-foreground'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className="mt-2 text-xs opacity-70">{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <input type="text" value={messageInput} onChange={(e) => setMessageInput(e.target.value)} placeholder="Type a message..." className="flex-1 rounded-lg border border-border bg-muted px-4 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                <button className="rounded-lg bg-primary p-2 text-primary-foreground transition-colors hover:bg-primary/90"><Send className="h-5 w-5" /></button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Live transcript from your connected conversation stream.</p>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
