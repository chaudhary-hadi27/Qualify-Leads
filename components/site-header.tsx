'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, Menu, Settings, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const NAV = [
  { label: 'Platform', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Support', href: '/support' },
]

type Variant = 'light' | 'dark'

export function SiteHeader({ variant = 'light' }: { variant?: Variant }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const dark = variant === 'dark'

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b',
        dark
          ? 'border-white/10 bg-navy text-navy-foreground'
          : 'border-border bg-background/90 backdrop-blur',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-heading text-xl font-extrabold tracking-tight">
          Layla <span className="text-gold">AI</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative text-sm font-medium transition-colors',
                  active
                    ? 'text-gold'
                    : dark
                      ? 'text-white/70 hover:text-white'
                      : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-gold" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/support"
            className="inline-flex h-9 items-center rounded-lg bg-gold px-4 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
          >
            Book Demo
          </Link>
          <button
            aria-label="Notifications"
            className={cn(
              'transition-colors',
              dark ? 'text-white/70 hover:text-white' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Bell className="size-5" />
          </button>
          <button
            aria-label="Settings"
            className={cn(
              'transition-colors',
              dark ? 'text-white/70 hover:text-white' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Settings className="size-5" />
          </button>
        </div>

        <button
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div
          className={cn(
            'border-t md:hidden',
            dark ? 'border-white/10 bg-navy' : 'border-border bg-background',
          )}
        >
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {NAV.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm font-medium',
                    active
                      ? 'text-gold'
                      : dark
                        ? 'text-white/80'
                        : 'text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link
              href="/support"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-lg bg-gold px-4 text-sm font-semibold text-gold-foreground"
            >
              Book Demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
