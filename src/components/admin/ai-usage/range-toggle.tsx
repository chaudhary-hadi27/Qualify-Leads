'use client'

import { useState } from 'react'
import { Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

const ranges = ['Last 24h', '7 Days', '30 Days']

export function RangeToggle() {
  const [active, setActive] = useState('Last 24h')

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1 rounded-xl border border-border bg-card p-1">
        {ranges.map((r) => (
          <button
            key={r}
            onClick={() => setActive(r)}
            className={cn(
              'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              active === r
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {r}
          </button>
        ))}
      </div>
      <button className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted">
        <Calendar className="size-4" />
        Custom
      </button>
    </div>
  )
}
