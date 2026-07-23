import Image from 'next/image'
import { Clock, PieChart, TrendingDown, X } from 'lucide-react'
import { SiteHeader } from '@/components/marketing/site-header'
import { SiteFooter } from '@/components/marketing/site-footer'
import { PricingCards } from '@/components/marketing/pricing-cards'

const LOGOS = ['EMIRATES LUXE', 'PALM HEIGHTS', 'MARINA ELITE', 'DOWNTOWN CORNER', 'JUMEIRAH REALTY']

const INACTION = [
  {
    icon: Clock,
    title: '3 AM WhatsApp',
    text: 'While your agents sleep, international investors are active. Layla responds in 2 seconds.',
  },
  {
    icon: X,
    title: 'Lead Decay',
    text: 'Lead conversion drops 80% after just 5 minutes of silence. Layla eliminates silence entirely.',
  },
  {
    icon: TrendingDown,
    title: 'Lost Revenue',
    text: 'Agencies lose an average of AED 120k monthly due to poor qualification protocols.',
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader variant="dark" />

      <main>
        {/* Hero */}
        <section className="bg-navy text-navy-foreground">
          <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:py-24">
            <span className="inline-block rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-xs font-semibold tracking-widest text-gold">
              PREMIUM REAL ESTATE AI
            </span>
            <h1 className="mt-6 font-heading text-4xl font-extrabold text-balance sm:text-5xl">
              Invest in Your Agency&apos;s Future.
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-pretty text-white/60">
              The elite choice for Dubai&apos;s top-tier real estate brokers. High ROI lead
              qualification while you sleep.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button className="inline-flex h-12 items-center rounded-lg bg-gold px-6 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90">
                Start Free Trial
              </button>
              <button className="inline-flex h-12 items-center rounded-lg border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                View Demo
              </button>
            </div>
          </div>
        </section>

        {/* Trusted by */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Trusted by Dubai&apos;s Finest
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {LOGOS.map((logo) => (
                <span
                  key={logo}
                  className="text-sm font-semibold tracking-wide text-muted-foreground/70"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <PricingCards />
        </section>

        {/* High ROI */}
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold text-foreground text-balance">
                High ROI: The Mathematics of Success
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                In Dubai&apos;s hyper-competitive market, a delay of 10 minutes is a lead lost to a
                competitor. Layla AI pays for itself with a single closed transaction.
              </p>

              <div className="mt-8 rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">Average Commission</span>
                  <span className="font-semibold text-foreground">AED 45,000</span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-4/5 rounded-full bg-gold" />
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-navy p-5 text-navy-foreground">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Annual Layla AI Growth Cost</span>
                  <span className="font-semibold text-gold">AED 47,988</span>
                </div>
                <p className="mt-2 text-sm italic text-white/60">
                  1 single deal covers 12 months of elite AI automation.
                </p>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/dubai-broker-desk.png"
                alt="Dubai real estate broker at desk"
                width={640}
                height={480}
                className="w-full rounded-2xl border border-border shadow-xl"
              />
              <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl bg-card/95 px-4 py-3 shadow-lg backdrop-blur">
                <div className="flex size-9 items-center justify-center rounded-full bg-gold text-gold-foreground">
                  <PieChart className="size-5" />
                </div>
                <div>
                  <p className="font-heading text-lg font-extrabold text-foreground">12x ROI</p>
                  <p className="text-xs text-muted-foreground">Minimum expected yearly return</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cost of Inaction */}
        <section className="mt-12 bg-navy py-16 text-navy-foreground">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-center font-heading text-3xl font-bold">The Cost of Inaction</h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-white/60">
              Missed messages are missed millions. Dubai doesn&apos;t sleep; neither should your
              agency.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {INACTION.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center"
                >
                  <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <item.icon className="size-5" />
                  </div>
                  <p className="mt-5 font-heading text-lg font-bold">{item.title}</p>
                  <p className="mt-2 text-sm text-white/60">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
            Ready to Scale to the Next Level?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Join 40+ leading Dubai agencies who have already automated their lead-to-viewing
            pipeline.
          </p>
          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 rounded-xl border border-border bg-card p-2 shadow-sm sm:flex-row">
            <input
              type="email"
              placeholder="Work email address"
              className="h-11 flex-1 rounded-lg bg-transparent px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="h-11 rounded-lg bg-navy px-6 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy/90"
            >
              Start Free Trial
            </button>
          </form>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
