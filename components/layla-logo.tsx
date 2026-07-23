import { cn } from '@/lib/utils'

export function LaylaLogo({
  variant = 'plain',
  className,
}: {
  variant?: 'plain' | 'badge' | 'mark'
  className?: string
}) {
  if (variant === 'badge') {
    return (
      <span
        className={cn(
          'inline-flex items-center rounded-xl bg-navy px-5 py-3 text-2xl font-extrabold tracking-tight text-gold-bright',
          className,
        )}
      >
        Layla AI
      </span>
    )
  }

  if (variant === 'mark') {
    return (
      <span
        className={cn(
          'flex h-8 w-8 items-center justify-center rounded-md bg-navy text-sm font-bold text-gold-bright',
          className,
        )}
      >
        L
      </span>
    )
  }

  return (
    <span className={cn('text-xl font-extrabold tracking-tight text-foreground', className)}>
      Layla AI
    </span>
  )
}
