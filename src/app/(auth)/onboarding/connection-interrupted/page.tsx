'use client'

import Link from 'next/link'
import { Link2Off, RefreshCw } from 'lucide-react'
import { OnboardingHeader } from '@/components/shared/onboarding-header'
import { SiteFooter } from '@/components/marketing/site-footer'

export default function ConnectionInterruptedPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <OnboardingHeader step={4} brand="left" />

      <main className="flex flex-1 flex-col items-center justify-center px-5 py-12">
        <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex flex-col items-center bg-secondary/50 px-8 pt-12 pb-8">
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-card">
              <Link2Off className="h-14 w-14 text-foreground" />
            </div>
            <span className="mt-2 flex items-center gap-2 rounded-full bg-card px-4 py-2 text-xs font-semibold uppercase tracking-wider text-foreground shadow-sm">
              <span className="h-2 w-2 rounded-full bg-destructive" />
              Connection Interrupted
            </span>
          </div>

          <div className="px-8 py-10 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Connection Interrupted
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-muted-foreground text-pretty">
              No worries — your progress is saved. A temporary glitch happened while reaching our
              servers. Let&apos;s try reconnecting to keep your setup moving.
            </p>

            <Link
              href="/onboarding/whatsapp"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-110"
            >
              <RefreshCw className="h-4 w-4" />
              Retry Connection
            </Link>

            <Link
              href="/onboarding/preview"
              className="mt-6 inline-block text-sm font-semibold text-gold hover:underline"
            >
              Continue Setup, Connect WhatsApp Later
            </Link>
          </div>
        </div>

        <div className="mt-8 flex w-full max-w-xl items-center gap-4">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Picking up from Step 4 of 9
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
