import type { LucideIcon } from 'lucide-react'

export type NavItem = {
  label: string
  href: string
  icon: LucideIcon
  /** How to determine active state. Default: exact for /admin and /dashboard overview, prefix otherwise. */
  match?: 'exact' | 'prefix'
}

export type AppVariant = 'client' | 'admin'
