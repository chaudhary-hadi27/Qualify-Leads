'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bot, Plus, LifeBuoy } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { AppVariant, NavItem } from '@/types/navigation'

type SidebarProps = {
  variant: AppVariant
  navItems: NavItem[]
  showAdminActions?: boolean
}

function isActive(pathname: string, item: NavItem): boolean {
  const mode = item.match ?? (item.href === '/admin' || item.href === '/dashboard/dashboard' ? 'exact' : 'prefix')
  return mode === 'exact' ? pathname === item.href : pathname.startsWith(item.href)
}

export function Sidebar({ variant, navItems, showAdminActions = false }: SidebarProps) {
  const pathname = usePathname()
  const isAdmin = variant === 'admin'

  if (isAdmin) {
    return (
      <aside className="hidden w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex items-center gap-3 px-6 py-6">
          <div className="flex size-10 items-center justify-center rounded-xl bg-gold text-gold-foreground">
            <Bot className="size-5" />
          </div>
          <div className="leading-tight">
            <p className="text-lg font-bold tracking-tight">Layla AI</p>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-sidebar-foreground/50">
              ADMIN
            </p>
          </div>
        </div>

        <nav className="mt-4 flex flex-1 flex-col gap-1 px-3">
          {navItems.map((item) => {
            const active = isActive(pathname, item)
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                  active
                    ? 'bg-sidebar-accent text-sidebar-foreground'
                    : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground',
                )}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-6 -translate-y-1/2 rounded-r border-l-2 border-gold bg-gold" />
                )}
                <Icon className="size-[18px]" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {showAdminActions && (
          <div className="flex flex-col gap-2 px-4 py-6">
            <Link
              href="#"
              className="flex items-center justify-center gap-2 rounded-lg bg-gold py-3 text-sm font-semibold text-gold-foreground transition-opacity hover:opacity-90"
            >
              <Plus className="size-4" />
              Create Tenant
            </Link>
            <Link
              href="/support"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
            >
              <LifeBuoy className="size-[18px]" />
              Support
            </Link>
          </div>
        )}
      </aside>
    )
  }

  return (
    <div className="fixed left-0 top-0 z-30 flex h-screen w-56 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="border-b border-sidebar-border p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary">
            <span className="text-sm font-bold text-primary-foreground">L</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-sidebar-foreground">Layla AI</h1>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Dubai Real Estate</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {navItems.map((item) => {
          const active = isActive(pathname, item)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                active
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50',
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="space-y-3 border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
            <span className="text-xs font-bold text-primary-foreground">ZA</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-sidebar-foreground">Agency Profile</p>
            <p className="text-xs text-muted-foreground">ADMIN</p>
          </div>
        </div>
      </div>
    </div>
  )
}
