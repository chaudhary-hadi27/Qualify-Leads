'use client'

import { Search, Bell, HelpCircle, User } from 'lucide-react'

interface HeaderProps {
  title?: string
  subtitle?: string
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-background border-b border-border">
      <div className="h-20 px-8 flex items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search leads, properties, or analytics..."
              className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-card rounded-lg transition-colors text-muted-foreground hover:text-foreground">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-card rounded-lg transition-colors text-muted-foreground hover:text-foreground">
            <HelpCircle className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 pl-3 border-l border-border">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">Sarah Jenkins</p>
              <p className="text-xs text-muted-foreground">Principal Partner</p>
            </div>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-bold">SJ</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
