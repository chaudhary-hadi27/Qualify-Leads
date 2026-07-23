import Link from 'next/link'
import { Clock } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Platform',
    links: ['Overview', 'Integrations', 'Automation', 'Security'],
  },
  {
    title: 'Resources',
    links: ['Blog', 'Case Studies', 'Documentation', 'Support'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Contact', 'Privacy'],
  },
]

export function SiteFooter({ variant = 'dark' }: { variant?: 'light' | 'dark' }) {
  if (variant === 'light') {
    return (
      <footer className="border-t border-border bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              &copy; 2024 Layla AI. Operating from Dubai: 09:00 - 18:00 GST. Avg response: &lt; 5 mins.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald" />
                Support Status: Online
              </span>
              <span className="flex items-center gap-2">
                <Clock className="size-4" />
                Average response time: under 2 hours
              </span>
            </div>
          </div>
          <nav className="flex flex-wrap gap-6 text-sm font-medium text-foreground">
            <Link href="#" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-gold">
              Terms of Service
            </Link>
            <Link href="/support" className="hover:text-gold">
              Support Hub
            </Link>
          </nav>
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <p className="font-heading text-lg font-extrabold">
              Layla <span className="text-gold">AI</span>
            </p>
            <p className="max-w-xs text-sm text-white/60">
              Built for Dubai&apos;s real estate market. The 24/7 bilingual AI that never lets a
              high-net-worth lead slip away.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-sm font-semibold">{col.title}</p>
              <ul className="space-y-3 text-sm text-white/60">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="transition-colors hover:text-gold">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2024 Layla AI. All rights reserved. Built for Dubai Real Estate.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">
              Privacy
            </Link>
            <Link href="#" className="hover:text-white">
              Terms
            </Link>
            <Link href="/support" className="hover:text-white">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function CompactFooter({
  className,
  links = ['Privacy', 'Terms', 'Support'],
  copyright = '© 2024 Layla AI. Built for Dubai Real Estate.',
}: {
  className?: string
  links?: string[]
  copyright?: string
}) {
  return (
    <footer className={['border-t border-border bg-background px-5 py-6 sm:px-8', className].filter(Boolean).join(' ')}>
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
        <p>{copyright}</p>
        <nav className="flex gap-6">
          {links.map((label) => (
            <Link key={label} href="#" className="transition-colors hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
