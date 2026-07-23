'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Line, ComposedChart } from 'recharts'

interface LeadsChartProps {
  data: Array<{ month: string; organic: number; ai: number }>
}

export function LeadsChart({ data }: LeadsChartProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-foreground">Leads Over Time</h3>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-muted-foreground"></div>
            <span className="text-sm text-muted-foreground">Organic</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span className="text-sm text-muted-foreground">AI Generated</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a3a5a" />
          <XAxis dataKey="month" stroke="#a0a8b8" />
          <YAxis stroke="#a0a8b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1f3a',
              border: '1px solid #2a3a5a',
              borderRadius: '8px',
            }}
            labelStyle={{ color: '#f5f5f5' }}
          />
          <Bar dataKey="organic" fill="#6a7a9a" />
          <Bar dataKey="ai" fill="#d4a574" />
          <Line type="monotone" dataKey="organic" stroke="#d4a574" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="ai" stroke="#000" strokeWidth={2} dot={false} strokeDasharray="5 5" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
