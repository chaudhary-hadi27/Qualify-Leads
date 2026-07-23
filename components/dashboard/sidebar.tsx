'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutGrid,
  Activity,
  Users,
  Building2,
  Cpu,
  Bot,
  Plus,
  LifeBuoy,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Overview', href: '/admin', icon: LayoutGrid },
  { label: 'System Health', href: '/admin/system-health', icon: Activity },
  { label: 'Users', href: '/admin/users', icon: Users },
  { label: 'Tenants', href: '/admin/tenants', icon: Building2 },
  { label: 'AI Usage', href: '/admin/ai-usage', icon: Cpu },
]

export function Sidebar() {
  const pathname = usePathname()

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
          const active = pathname === item.href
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

      <div className="flex flex-col gap-2 px-4 py-6">
        <Link
          href="#"
          className="flex items-center justify-center gap-2 rounded-lg bg-gold py-3 text-sm font-semibold text-gold-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" />
          Create Tenant
        </Link>
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
        >
          <LifeBuoy className="size-[18px]" />
          Support
        </Link>
      </div>
    </aside>
  )
}
