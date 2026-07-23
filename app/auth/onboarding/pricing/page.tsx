'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2, Headphones, RefreshCw, ShieldCheck } from 'lucide-react'
import { SiteFooter } from '@/components/site-footer'

const PLANS = [
  {
    audience: 'For Individuals',
    name: 'Starter',
    price: '$59',
    features: ['Up to 5 active listings', 'Basic AI lead qualification', 'Email support (24h response)'],
    featured: false,
  },
  {
    audience: 'Most Popular',
    name: 'Growth',
    price: '$199',
    features: [
      'Up to 25 active listings',
      'Advanced Predictive Lead Scoring',
      'Automated Viewing Scheduling',
      'WhatsApp Business Integration',
    ],
    featured: true,
  },
  {
    audience: 'For Agencies',
    name: 'Elite',
    price: '$499',
    features: ['Unlimited listings', 'Custom AI Model Training', 'Personal Account Manager'],
    featured: false,
  },
]

const TRUST = [
  { icon: ShieldCheck, title: 'Secure Checkout', body: 'Enterprise-grade encryption for all data.' },
  { icon: RefreshCw, title: 'Flexible Scaling', body: 'Upgrade or downgrade your plan at any time.' },
  { icon: Headphones, title: '24/7 Concierge', body: 'Dedicated support for the Dubai market.' },
]

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Marketing nav */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-8">
            <span className="text-xl font-extrabold tracking-tight">Layla AI</span>
            <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
              <Link href="#" className="hover:text-foreground">
                Platform
              </Link>
              <Link href="#" className="font-medium text-foreground underline underline-offset-8 decoration-gold decoration-2">
                Pricing
              </Link>
              <Link href="#" className="hover:text-foreground">
                Support
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-110"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Onboarding sub-header */}
      <div className="border-b border-border">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-5 py-3 sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-gold">Step 8 of 9</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
            <div className="h-full w-[88%] rounded-full bg-gold" />
          </div>
          <span className="hidden text-xs font-semibold text-gold sm:inline">88% Complete</span>
          <Link
            href="#"
            className="hidden items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground sm:flex"
          >
            Save and continue later
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground text-balance sm:text-5xl">
            Start Your 14-Day Free Trial
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground text-pretty">
            No credit card required to start. Cancel anytime. Choose the plan that fits your current
            property portfolio and scale as you grow.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border bg-card p-8 shadow-sm ${
                plan.featured
                  ? 'border-gold ring-2 ring-gold lg:-mt-4 lg:mb-4'
                  : 'border-border'
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-px right-6 rounded-b-lg bg-gold px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-foreground">
                  Recommended
                </span>
              )}
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                {plan.audience}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-foreground">{plan.name}</h2>
              <p className="mt-4 flex items-end gap-1">
                <span className="text-5xl font-extrabold tracking-tight text-foreground">
                  {plan.price}
                </span>
                <span className="mb-1 text-muted-foreground">/mo</span>
              </p>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-foreground">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/auth/onboarding/complete"
                className={`mt-8 flex w-full items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                  plan.featured
                    ? 'bg-gold text-gold-foreground hover:brightness-105'
                    : 'border border-gold text-gold hover:bg-accent'
                }`}
              >
                Start Free Trial
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            {TRUST.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex flex-col items-center">
                <Icon className="h-6 w-6 text-gold" />
                <h3 className="mt-3 font-semibold text-foreground">{title}</h3>
                <p className="mt-1 max-w-xs text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
