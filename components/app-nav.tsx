import Link from 'next/link'
import { Bell, Settings } from 'lucide-react'

const NAV = ['Dashboard', 'Leads', 'Properties', 'Analytics', 'Support']

export function AppNav() {
  return (
    <header className="bg-navy text-navy-foreground">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <div className="flex items-center gap-8">
          <span className="text-lg font-extrabold tracking-tight">Layla AI</span>
          <nav className="hidden items-center gap-6 text-sm text-navy-foreground/70 md:flex">
            {NAV.map((item) => (
              <Link key={item} href="#" className="transition-colors hover:text-navy-foreground">
                {item}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="rounded-lg bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:brightness-95"
          >
            Book Demo
          </Link>
          <button type="button" aria-label="Notifications" className="text-navy-foreground/80 hover:text-navy-foreground">
            <Bell className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Settings" className="text-navy-foreground/80 hover:text-navy-foreground">
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
