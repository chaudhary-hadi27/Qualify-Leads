import type { ReactNode } from 'react'
import { Sidebar } from '@/components/shared/Sidebar'
import { Topbar } from '@/components/shared/Topbar'
import type { AppVariant, NavItem } from '@/types/navigation'

type AppShellProps = {
  variant: AppVariant
  navItems: NavItem[]
  children: ReactNode
  searchPlaceholder?: string
  userRole?: string
  hasNotification?: boolean
  showAdminActions?: boolean
}

export function AppShell({
  variant,
  navItems,
  children,
  searchPlaceholder,
  userRole,
  hasNotification,
  showAdminActions,
}: AppShellProps) {
  const isAdmin = variant === 'admin'

  if (isAdmin) {
    return (
      <div className="flex min-h-screen bg-background">
        <Sidebar variant={variant} navItems={navItems} showAdminActions={showAdminActions} />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar
            variant={variant}
            searchPlaceholder={searchPlaceholder}
            userRole={userRole}
            hasNotification={hasNotification}
          />
          <main className="flex-1 px-6 py-8 lg:px-10">{children}</main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar variant={variant} navItems={navItems} />
      <div className="ml-56 flex flex-1 flex-col">
        <Topbar variant={variant} searchPlaceholder={searchPlaceholder} userRole={userRole} />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
