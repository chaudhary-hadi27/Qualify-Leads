'use client'

import { useEffect, useState } from 'react'

const BAR_COUNT = 8

export function GlobalTraffic() {
  const [bars, setBars] = useState<number[]>(
    Array.from({ length: BAR_COUNT }, (_, i) => 30 + ((i * 37) % 60)),
  )
  const [load, setLoad] = useState(42.8)

  useEffect(() => {
    const id = setInterval(() => {
      setBars((prev) => prev.map(() => 20 + Math.random() * 80))
      setLoad(() => Number((38 + Math.random() * 10).toFixed(1)))
    }, 1200)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
      <h2 className="text-xl font-bold text-foreground">Global Traffic</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Live visualization of API throughput.
      </p>

      <div className="relative mt-6 flex-1 overflow-hidden rounded-xl bg-primary p-5">
        {/* faint grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between opacity-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-px w-full bg-primary-foreground" />
          ))}
        </div>

        {/* current load */}
        <div className="absolute bottom-5 left-5 rounded-lg bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur">
          <p className="text-[11px] font-medium tracking-wide text-primary-foreground/60">
            CURRENT LOAD
          </p>
          <p className="mt-1 text-primary-foreground">
            <span className="text-3xl font-bold">{load}</span>{' '}
            <span className="text-sm text-primary-foreground/60">req/s</span>
          </p>
        </div>

        {/* mini bar chart */}
        <div className="absolute bottom-5 right-5 flex h-16 items-end gap-1.5">
          {bars.map((h, i) => (
            <div
              key={i}
              className="w-2 rounded-sm bg-gold transition-all duration-1000 ease-out"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
