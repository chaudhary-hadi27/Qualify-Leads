import Image from 'next/image'
import { Search, Bell, HelpCircle } from 'lucide-react'

type TopbarProps = {
  searchPlaceholder?: string
  userRole?: string
  hasNotification?: boolean
}

export function Topbar({
  searchPlaceholder = 'Search...',
  userRole = 'SUPER ADMIN',
  hasNotification = false,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-border bg-background/95 px-6 py-3 backdrop-blur">
      <div className="relative flex-1 max-w-xl">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder={searchPlaceholder}
          aria-label="Search"
          className="h-10 w-full rounded-lg border border-transparent bg-muted pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:bg-card focus:outline-none"
        />
      </div>

      <button className="hidden shrink-0 items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:flex">
        New Report
      </button>

      <div className="flex items-center gap-1">
        <button
          aria-label="Notifications"
          className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Bell className="size-5" />
          {hasNotification && (
            <span className="absolute right-2 top-2 size-2 rounded-full bg-danger" />
          )}
        </button>
        <button
          aria-label="Help"
          className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <HelpCircle className="size-5" />
        </button>
      </div>

      <div className="h-8 w-px bg-border" />

      <div className="flex items-center gap-3">
        <div className="text-right leading-tight">
          <p className="text-sm font-semibold text-foreground">Admin User</p>
          <p className="text-[11px] font-medium tracking-wide text-muted-foreground">
            {userRole}
          </p>
        </div>
        <Image
          src="/admin-avatar.png"
          alt="Admin User"
          width={40}
          height={40}
          className="size-10 rounded-full object-cover"
        />
      </div>
    </header>
  )
}
