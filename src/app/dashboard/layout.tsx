import { AppShell } from '@/components/shared/AppShell'
import { clientNavItems } from '@/lib/navigation'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      variant="client"
      navItems={clientNavItems}
      searchPlaceholder="Search leads, properties, or analytics..."
    >
      {children}
    </AppShell>
  )
}
