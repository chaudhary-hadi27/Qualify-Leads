import {
  Activity,
  BarChart3,
  Building2,
  Cpu,
  Grid3X3,
  LayoutGrid,
  MessageSquare,
  Settings,
  Users,
} from 'lucide-react'
import type { NavItem } from '@/types/navigation'

export const clientNavItems: NavItem[] = [
  { label: 'Overview', href: '/dashboard/dashboard', icon: Grid3X3, match: 'exact' },
  { label: 'Leads', href: '/dashboard/leads', icon: Users, match: 'prefix' },
  { label: 'Conversations', href: '/dashboard/conversations', icon: MessageSquare, match: 'prefix' },
  { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3, match: 'prefix' },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings, match: 'prefix' },
]

export const adminNavItems: NavItem[] = [
  { label: 'Overview', href: '/admin', icon: LayoutGrid, match: 'exact' },
  { label: 'System Health', href: '/admin/system-health', icon: Activity, match: 'prefix' },
  { label: 'Users', href: '/admin/users', icon: Users, match: 'prefix' },
  { label: 'Tenants', href: '/admin/tenants', icon: Building2, match: 'prefix' },
  { label: 'AI Usage', href: '/admin/ai-usage', icon: Cpu, match: 'prefix' },
]
