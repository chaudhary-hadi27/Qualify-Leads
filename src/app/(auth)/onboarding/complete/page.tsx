import Link from 'next/link'
import { ArrowRight, BadgeCheck, CheckCircle2, MessagesSquare, UserPlus } from 'lucide-react'
import { SiteFooter } from '@/components/marketing/site-footer'

const STARTED = [
  { icon: UserPlus, label: 'Invite your team' },
  { icon: MessagesSquare, label: 'Customize questions' },
  { icon: MessagesSquare, label: 'Review first chat' },
]

export default function CompletePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-5 py-4 sm:px-8">
          <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-gold">
            Setup Complete
          </span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-border">
            <div className="h-full w-full rounded-full bg-gold" />
          </div>
          <span className="shrink-0 text-sm font-medium text-gold">Step 9 of 9</span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-5 py-16 text-center">
        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-accent">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold">
            <CheckCircle2 className="h-10 w-10 text-gold" strokeWidth={2.5} />
          </span>
        </div>

        <h1 className="mt-8 text-5xl font-extrabold tracking-tight text-foreground">
          You&apos;re Live
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground text-pretty">
          Layla is now watching your WhatsApp number and ready to qualify your next lead.
        </p>

        <Link
          href="/login"
          className="mt-8 flex items-center gap-2 rounded-lg bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-110"
        >
          Go to My Dashboard
          <ArrowRight className="h-4 w-4 text-gold-bright" />
        </Link>

        <div className="mt-14 w-full rounded-2xl border border-border bg-card p-6 text-left shadow-sm sm:p-8">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <BadgeCheck className="h-5 w-5 text-gold" />
            Getting Started
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {STARTED.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-start gap-3 rounded-xl bg-secondary/60 p-5 transition-colors hover:bg-secondary"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </span>
                <span className="text-sm font-medium text-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="border-t border-border py-2 text-center text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          System Operational • Dubai Cluster
        </span>
      </div>

      <SiteFooter />
    </div>
  )
}
