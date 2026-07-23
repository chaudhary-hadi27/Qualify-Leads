'use client'

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts'

interface LeadsByIntentChartProps {
  data: Array<{ name: string; value: number }>
}

const COLORS = ['#1a1f3a', '#d4a574', '#6a7a9a']

export function LeadsByIntentChart({ data }: LeadsByIntentChartProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-xl font-bold text-foreground mb-6">Leads by Intent</h3>

      <div className="space-y-6">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1f3a',
                border: '1px solid #2a3a5a',
                borderRadius: '8px',
              }}
              labelStyle={{ color: '#f5f5f5' }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="space-y-3 pt-4 border-t border-border">
          {data.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                <span className="text-sm text-muted-foreground">{item.name}</span>
              </div>
              <span className="text-sm font-medium text-foreground">{item.value}%</span>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="text-center space-y-1">
          <p className="text-2xl font-bold text-foreground">1,248</p>
          <p className="text-xs text-muted-foreground">TOTAL</p>
        </div>
      </div>
    </div>
  )
}
