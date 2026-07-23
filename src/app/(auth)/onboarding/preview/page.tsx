'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, Check, Plus, Send, Sparkles } from 'lucide-react'
import { OnboardingHeader } from '@/components/shared/onboarding-header'

const CAPTURES = [
  {
    title: 'Budget Qualification',
    body: 'Identifies if the prospect has the liquidity for the specific listing price point.',
  },
  {
    title: 'Location Intent',
    body: 'Captures preferred clusters, proximity to schools, or specific beachfront desires.',
  },
  {
    title: 'Buyer Persona',
    body: 'Distinguishes between "End User" vs "Investor" to pivot agent\'s pitch.',
  },
  {
    title: 'Timeline & Readiness',
    body: 'Labels leads as Hot, Warm, or Cold based on their expected closing date.',
  },
]

export default function PreviewPage() {
  const [lang, setLang] = useState<'en' | 'ar'>('en')

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <OnboardingHeader step={6} brand="left" />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            See Layla in Action Before You Go Live
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Layla only qualifies — your agents always close.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Chat preview */}
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between bg-navy px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold">
                  <Sparkles className="h-4 w-4 text-navy" />
                </span>
                <div>
                  <p className="text-sm font-bold text-navy-foreground">Layla AI Preview</p>
                  <p className="flex items-center gap-1.5 text-xs text-navy-foreground/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                    LIVE INTERACTION
                  </p>
                </div>
              </div>
              <div className="flex items-center rounded-md bg-white/10 p-0.5 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`rounded px-3 py-1 transition-colors ${
                    lang === 'en' ? 'bg-gold text-navy' : 'text-navy-foreground/70'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ar')}
                  className={`rounded px-3 py-1 transition-colors ${
                    lang === 'ar' ? 'bg-gold text-navy' : 'text-navy-foreground/70'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>

            <div className="space-y-4 p-5">
              <Bubble from="ai" time="10:02 AM">
                Hello! I&apos;m Layla from Prestige Realty. I saw you were looking at the 3-bedroom
                villas in Palm Jumeirah. Are you looking for investment or personal use?
              </Bubble>
              <Bubble from="user" time="10:03 AM">
                Hi Layla. Mostly for investment, but might stay there sometimes. What&apos;s the
                starting price?
              </Bubble>
              <Bubble from="ai" time="10:03 AM">
                Understood. Prices start from AED 12M. To better assist, could you share your
                approximate budget range and preferred timeline for handover?
              </Bubble>
            </div>

            <div className="flex items-center gap-3 border-t border-border p-4">
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary"
              >
                <Plus className="h-5 w-5" />
              </button>
              <div className="flex-1 rounded-full border border-input px-4 py-2.5 text-sm text-muted-foreground/70">
                Type a message...
              </div>
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-gold hover:bg-accent"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Captures */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-foreground">What Layla Will Capture</h2>
            <div className="mt-6 space-y-4">
              {CAPTURES.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-xl bg-secondary/60 p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1b7a3d]">
                    <Check className="h-4 w-4 text-white" />
                  </span>
                  <div>
                    <h3 className="font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            href="/onboarding/team"
            className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-110"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
    </div>
  )
}

function Bubble({
  from,
  time,
  children,
}: {
  from: 'ai' | 'user'
  time: string
  children: React.ReactNode
}) {
  const isUser = from === 'user'
  return (
    <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'rounded-br-sm bg-[#dcf7e3] text-foreground'
            : 'rounded-bl-sm border border-border bg-card text-foreground'
        }`}
      >
        {children}
      </div>
      <span className="mt-1 px-1 text-xs text-muted-foreground">{time}</span>
    </div>
  )
}
