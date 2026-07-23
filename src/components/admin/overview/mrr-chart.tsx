'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const months = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
]

// Normalized y values (0-100, higher = taller)
const monthlyData = [18, 20, 22, 30, 48, 58, 50, 46, 58, 92, 96, 90]
const dailyData = [30, 34, 28, 40, 52, 44, 62, 58, 70, 78, 72, 88]

const W = 720
const H = 320
const PAD_X = 8

function buildPath(values: number[]) {
  const step = (W - PAD_X * 2) / (values.length - 1)
  const points = values.map((v, i) => ({
    x: PAD_X + i * step,
    y: H - 30 - (v / 100) * (H - 70),
  }))

  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const cx = (p0.x + p1.x) / 2
    d += ` C ${cx} ${p0.y} ${cx} ${p1.y} ${p1.x} ${p1.y}`
  }
  return { d, points }
}

export function MrrChart() {
  const [range, setRange] = useState<'daily' | 'monthly'>('monthly')
  const values = range === 'monthly' ? monthlyData : dailyData
  const { d, points } = buildPath(values)
  const area = `${d} L ${points[points.length - 1].x} ${H - 30} L ${points[0].x} ${H - 30} Z`
  const octIndex = 9
  const octPoint = points[octIndex]

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">MRR Growth</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tracking recurring revenue performance across all tiers
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1 rounded-lg bg-muted p-1">
          {(['daily', 'monthly'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors',
                range === r
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-6 flex-1">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="mrrFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.66 0.12 82)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="oklch(0.66 0.12 82)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#mrrFill)" />
          <path
            d={d}
            fill="none"
            stroke="oklch(0.66 0.12 82)"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <line
            x1={octPoint.x}
            y1={octPoint.y}
            x2={octPoint.x}
            y2={H - 30}
            stroke="oklch(0.66 0.12 82)"
            strokeWidth={1.5}
            strokeDasharray="2 3"
            opacity={0.6}
          />
          <circle cx={octPoint.x} cy={octPoint.y} r={5} fill="oklch(0.66 0.12 82)" />
        </svg>

        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg"
          style={{
            left: `${(octPoint.x / W) * 100}%`,
            top: `${(octPoint.y / H) * 100}%`,
          }}
        >
          AED 425,120.00
        </div>
      </div>

      <div className="mt-2 flex justify-between text-xs font-medium tracking-wide text-muted-foreground">
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  )
}
