import { AppShell } from '@/components/shared/AppShell'
import { adminNavItems } from '@/lib/navigation'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      variant="admin"
      navItems={adminNavItems}
      searchPlaceholder="Search tenants, transactions, or logs..."
      userRole="SUPER-ADMIN"
      hasNotification
      showAdminActions
    >
      {children}
    </AppShell>
  )
}
