'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Info,
  Lock,
  MessageSquare,
  Phone,
  PlusCircle,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'
import { OnboardingHeader } from '@/components/shared/onboarding-header'
import { SiteFooter } from '@/components/marketing/site-footer'

export default function WhatsAppPage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <OnboardingHeader step={4} showPercent brand="right" />

      <main className="mx-auto grid w-full max-w-7xl flex-1 gap-12 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:py-16">
        {/* Left */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
              <Lock className="h-3.5 w-3.5" />
              Secure Connection
            </span>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
              Not Connected
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground text-balance sm:text-5xl">
            Connect Your WhatsApp <span className="text-gold">Business</span> Number
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Layla works alongside your existing number without affecting your chat history or
            personal privacy.
          </p>

          <div className="mt-10 space-y-4">
            <FeatureCard
              icon={ShieldCheck}
              title="Privacy Guaranteed"
              body="Your end-to-end encryption remains intact. Layla only manages professional lead inquiries."
            />
            <FeatureCard
              icon={RefreshCw}
              title="Zero Disruption"
              body="Maintain your current WhatsApp Business status while Layla handles the heavy lifting in the background."
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-5">
          {/* Existing number */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground text-balance">
                  I already have a WhatsApp Business number
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Connect your verified Meta Business account in seconds.
                </p>
              </div>
              <MessageSquare className="hidden h-10 w-10 shrink-0 text-border sm:block" />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 rounded-lg border border-input bg-card px-4 py-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">+971</span>
                <input
                  type="tel"
                  placeholder="50 123 4567"
                  className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/60"
                />
              </div>
              <Link
                href="/onboarding/preview"
                className="flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground transition-colors hover:brightness-125"
              >
                Connect
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Set one up (accordion) */}
          <div className="rounded-2xl border border-border bg-card shadow-sm">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="flex w-full items-center gap-4 p-6 text-left"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary">
                <PlusCircle className="h-5 w-5 text-foreground" />
              </span>
              <span className="flex-1">
                <span className="block text-xl font-bold text-foreground">
                  I need to set one up
                </span>
                <span className="mt-1 block text-muted-foreground">
                  We&apos;ll guide you through the Meta Business verification.
                </span>
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                  open ? 'rotate-180' : ''
                }`}
              />
            </button>
            {open && (
              <div className="border-t border-border px-6 py-5 text-sm text-muted-foreground">
                We&apos;ll open the Meta Business Suite and walk you through creating a verified
                WhatsApp Business profile — typically a 5 minute process.
              </div>
            )}
          </div>

          {/* Info note */}
          <div className="flex items-start gap-3 rounded-xl bg-secondary/70 p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <p className="text-sm italic text-muted-foreground">
              &quot;Your existing WhatsApp number and chat history are never affected — Layla works
              alongside it.&quot;
            </p>
          </div>

          <div className="h-px bg-border" />

          <div className="flex justify-end">
            <Link
              href="/onboarding/preview"
              className="flex items-center gap-2 rounded-lg bg-secondary px-6 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-border"
            >
              Continue
              <Lock className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

function FeatureCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  body: string
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy">
        <Icon className="h-5 w-5 text-navy-foreground" />
      </span>
      <div>
        <h3 className="font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{body}</p>
      </div>
    </div>
  )
}
