import Image from 'next/image'
import { Search, Bell, HelpCircle } from 'lucide-react'
import type { AppVariant } from '@/types/navigation'

type TopbarProps = {
  variant?: AppVariant
  searchPlaceholder?: string
  userName?: string
  userRole?: string
  userAvatarSrc?: string
  userInitials?: string
  hasNotification?: boolean
}

export function Topbar({
  variant = 'client',
  searchPlaceholder = 'Search...',
  userName = variant === 'admin' ? 'Admin User' : 'Sarah Jenkins',
  userRole = variant === 'admin' ? 'SUPER ADMIN' : 'Principal Partner',
  userAvatarSrc = variant === 'admin' ? '/admin-avatar.png' : undefined,
  userInitials = 'SJ',
  hasNotification = false,
}: TopbarProps) {
  const isAdmin = variant === 'admin'

  if (isAdmin) {
    return (
      <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-border bg-background/95 px-6 py-3 backdrop-blur">
        <div className="relative max-w-xl flex-1">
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
            <p className="text-sm font-semibold text-foreground">{userName}</p>
            <p className="text-[11px] font-medium tracking-wide text-muted-foreground">{userRole}</p>
          </div>
          {userAvatarSrc ? (
            <Image
              src={userAvatarSrc}
              alt={userName}
              width={40}
              height={40}
              className="size-10 rounded-full object-cover"
            />
          ) : (
            <div className="flex size-10 items-center justify-center rounded-full bg-primary">
              <span className="text-sm font-bold text-primary-foreground">{userInitials}</span>
            </div>
          )}
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="flex h-20 items-center justify-between gap-4 px-8">
        <div className="max-w-2xl flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="w-full rounded-lg border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-card hover:text-foreground">
            <Bell className="h-5 w-5" />
          </button>
          <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-card hover:text-foreground">
            <HelpCircle className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 border-l border-border pl-3">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{userName}</p>
              <p className="text-xs text-muted-foreground">{userRole}</p>
            </div>
            {userAvatarSrc ? (
              <Image
                src={userAvatarSrc}
                alt={userName}
                width={40}
                height={40}
                className="size-10 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <span className="text-sm font-bold text-primary-foreground">{userInitials}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
