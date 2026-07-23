'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, ChevronDown, PlusCircle, UserPlus, X } from 'lucide-react'
import { OnboardingHeader } from '@/components/shared/onboarding-header'
import { SiteFooter } from '@/components/marketing/site-footer'

interface Invite {
  id: number
  initials: string
  email: string
  role: 'ADMIN' | 'AGENT'
}

const INITIAL_INVITES: Invite[] = [
  { id: 1, initials: 'JS', email: 'jordan.smith@luxrealty.ae', role: 'ADMIN' },
  { id: 2, initials: 'AK', email: 'a.khan@propertyvault.com', role: 'AGENT' },
]

export default function TeamPage() {
  const [invites, setInvites] = useState(INITIAL_INVITES)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <OnboardingHeader step={7} label="Onboarding Progress" brand="left" />

      <main className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:py-16">
        {/* Left */}
        <div>
          <div className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-[2.5rem] rounded-tr-[6rem] border border-border bg-accent/40">
              <Image
                src="/team-dubai.png"
                alt="A real estate team collaborating in a Dubai office"
                width={520}
                height={440}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-lg">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
                <UserPlus className="h-5 w-5 text-gold" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Team Sync</p>
                <p className="text-xs text-muted-foreground">4 members online</p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground text-balance">
              Bring Your Team Onboard
            </h1>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              Collaborate seamlessly with your agents. Layla AI thrives on shared intelligence,
              helping your entire brokerage close deals faster.
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Pending Invites
          </h2>
          <div className="mt-4 space-y-3">
            {invites.map((invite) => (
              <div
                key={invite.id}
                className="flex items-center gap-4 rounded-xl border border-border p-4"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                    invite.role === 'ADMIN'
                      ? 'bg-navy text-navy-foreground'
                      : 'bg-secondary text-foreground'
                  }`}
                >
                  {invite.initials}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{invite.email}</p>
                  <span
                    className={`mt-1 inline-block rounded border px-2 py-0.5 text-xs font-semibold uppercase ${
                      invite.role === 'ADMIN'
                        ? 'border-gold/40 text-gold'
                        : 'border-green-600/30 text-green-700'
                    }`}
                  >
                    {invite.role}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${invite.email}`}
                  onClick={() => setInvites((prev) => prev.filter((i) => i.id !== invite.id))}
                  className="text-muted-foreground transition-colors hover:text-destructive"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>

          <h2 className="mt-8 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Add New Team Member
          </h2>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="colleague@email.com"
              className="flex-1 rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
            <button
              type="button"
              className="flex shrink-0 items-center justify-between gap-3 rounded-lg border border-input px-4 py-3 text-sm font-medium text-foreground"
            >
              Role: Agent
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
          <button
            type="button"
            className="mt-4 flex items-center gap-2 text-sm font-medium text-gold hover:underline"
          >
            <PlusCircle className="h-4 w-4" />
            Add Another
          </button>

          <div className="my-6 h-px bg-border" />

          <Link
            href="/onboarding/pricing"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-110"
          >
            Send Invites &amp; Continue
            <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="mt-4 text-center">
            <Link
              href="/onboarding/pricing"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Skip for now — invite my team later
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
