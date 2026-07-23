import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LaylaLogo } from '@/components/shared/layla-logo'

interface OnboardingHeaderProps {
  step: number
  total?: number
  /** override the left label, e.g. "SETUP COMPLETE" */
  label?: string
  /** show a percentage complete instead of / next to step */
  showPercent?: boolean
  /** position of the brand: 'left' (default) or 'right' */
  brand?: 'left' | 'right' | 'none'
  className?: string
}

export function OnboardingHeader({
  step,
  total = 9,
  label,
  showPercent = false,
  brand = 'left',
  className,
}: OnboardingHeaderProps) {
  const percent = Math.round((step / total) * 100)

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur',
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-5 py-4 sm:px-8">
        {brand === 'left' && (
          <div className="flex shrink-0 items-center gap-3">
            <LaylaLogo />
          </div>
        )}

        <div className="flex min-w-0 flex-1 items-center gap-4">
          <span className="hidden shrink-0 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:inline">
            {label ?? `Step ${step} of ${total}`}
          </span>
          <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-gold transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          {showPercent && (
            <span className="hidden shrink-0 text-xs font-semibold text-gold sm:inline">
              {percent}% Complete
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <Link
            href="#"
            className="hidden items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            Save and continue later
            <ArrowRight className="h-4 w-4" />
          </Link>
          {brand === 'right' && <LaylaLogo />}
        </div>
      </div>
    </header>
  )
}
