'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Camera, User, Users, UsersRound } from 'lucide-react'
import { OnboardingHeader } from '@/components/onboarding-header'

const AREAS = ['Dubai Marina', 'Downtown Dubai', 'JVC', 'Business Bay', 'Palm Jumeirah']

const TEAM_SIZES = [
  { id: 'solo', label: 'Just me', icon: User },
  { id: 'small', label: '2-10 agents', icon: Users },
  { id: 'large', label: '10+ agents', icon: UsersRound },
]

export default function AgencyPage() {
  const [areas, setAreas] = useState<string[]>([])
  const [team, setTeam] = useState('solo')

  function toggleArea(area: string) {
    setAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area],
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <OnboardingHeader step={3} brand="left" />

      <main className="flex flex-1 items-start justify-center px-5 py-10 sm:py-16">
        <div className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Tell us about your agency
          </h1>
          <p className="mt-2 text-muted-foreground">
            Help us tailor your experience by providing your agency details and focus areas.
          </p>

          {/* Identity */}
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
            <button
              type="button"
              className="group flex h-28 w-28 shrink-0 flex-col items-center justify-center gap-1 rounded-full border-2 border-dashed border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <Camera className="h-6 w-6" />
              <span className="text-xs font-medium">Upload Logo</span>
            </button>

            <div className="flex-1">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Agency Identity
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Recommended: 512x512px. PNG or JPG. This will appear on all client-facing reports.
              </p>
              <input
                type="text"
                placeholder="Agency Name"
                className="mt-4 w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
          </div>

          {/* Business area */}
          <div className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Primary Business Area
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {AREAS.map((area) => {
                const active = areas.includes(area)
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => toggleArea(area)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'border-gold bg-accent text-foreground'
                        : 'border-border text-muted-foreground hover:border-gold/60 hover:text-foreground'
                    }`}
                  >
                    {area}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Team size */}
          <div className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Team Size
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {TEAM_SIZES.map(({ id, label, icon: Icon }) => {
                const active = team === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTeam(id)}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-4 text-left transition-colors ${
                      active
                        ? 'border-gold bg-accent'
                        : 'border-border hover:border-gold/50'
                    }`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                      <Icon className="h-5 w-5 text-foreground" />
                    </span>
                    <span className="text-sm font-medium text-foreground">{label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <Link
            href="/auth/onboarding/whatsapp"
            className="mt-10 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-110"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </Link>

          <div className="mt-4 text-center">
            <Link
              href="/auth/onboarding/whatsapp"
              className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Skip for now
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
