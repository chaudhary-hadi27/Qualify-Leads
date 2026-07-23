import { TrendingUp } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: string | number
  change?: number
  changeLabel?: string
  highlight?: 'gold' | 'primary'
  withIndicator?: boolean
}

export function MetricCard({
  label,
  value,
  change,
  changeLabel = 'vs last week',
  highlight,
  withIndicator,
}: MetricCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">{label}</p>
      
      <div className="space-y-4">
        <div className="flex items-baseline gap-2">
          <h3 className={`text-3xl font-bold ${
            highlight === 'gold' ? 'text-primary' : 'text-foreground'
          }`}>
            {value}
          </h3>
          {change !== undefined && (
            <span className="text-sm font-medium text-green-400 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              +{change}%
            </span>
          )}
        </div>

        {withIndicator && (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary/50"></div>
            <span className="text-xs text-muted-foreground">Active</span>
          </div>
        )}

        {change !== undefined && !withIndicator && (
          <p className="text-xs text-muted-foreground">{changeLabel}</p>
        )}
      </div>
    </div>
  )
}
