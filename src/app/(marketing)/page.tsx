import Image from 'next/image'
import {
  AlarmClock,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bot,
  Filter,
  Languages,
  LayoutDashboard,
  MessageSquare,
  Quote,
  Route,
  ShieldAlert,
  Sparkles,
  TrendingDown,
  UserCheck,
  Zap,
} from 'lucide-react'
import { SiteHeader } from '@/components/marketing/site-header'
import { SiteFooter } from '@/components/marketing/site-footer'
import { PricingCards } from '@/components/marketing/pricing-cards'
import { FaqAccordion } from '@/components/marketing/faq-accordion'

const ANXIETY = [
  {
    icon: AlarmClock,
    title: 'The Stress of the 3 AM Inquiry',
    text: 'Waking up to missed messages from high-net-worth investors who have already moved on to the next agency.',
  },
  {
    icon: Filter,
    title: 'The Manual Qualification Grind',
    text: 'Your elite agents wasting precious peak-market hours chasing "tyre-tyre" and unqualified tenants.',
  },
  {
    icon: ShieldAlert,
    title: 'Reputational Erosion',
    text: 'Slow response times damaging your hard-earned premium brand image in a market that demands instant luxury service.',
  },
]

const CALM = [
  {
    icon: Zap,
    title: 'Instant Relief, 24/7',
    text: 'Every lead answered without delay, ensuring your brand never rests.',
  },
  {
    icon: Filter,
    title: 'Effortless Filtration',
    text: 'AI qualifies every conversation so your team only invests in serious buyers.',
  },
  {
    icon: BadgeCheck,
    title: 'Elite Brand Dominance',
    text: 'Consistent, professional responses reinforce your luxury position in the market.',
  },
]

const STATS = [
  { value: '2 second', label: 'average response time', sub: 'Beating the industry average of 47 minutes.' },
  { value: '24/7', label: 'bilingual coverage', sub: 'Flawless Arabic and English conversations at all hours.' },
  { value: '68%', label: 'avg. qualification rate', sub: 'Highly accurate screening of serious buyers and tenants.' },
]

const BLUEPRINT = [
  {
    icon: Zap,
    title: 'Instant Connection',
    text: 'Lead inquiries via WhatsApp about a listing in Palm Jumeirah are responded to instantly, greeting the customer by name.',
  },
  {
    icon: Sparkles,
    title: 'Smart Qualification',
    text: 'Our AI identifies budget, location preference, and urgency through natural, conversational Arabic or English.',
  },
  {
    icon: UserCheck,
    title: 'VIP Handover',
    text: 'The highest-priority leads are passed directly to your top agents with a full transcript and a "Hot Prospect" notification.',
  },
]

const FEATURES = [
  { icon: MessageSquare, title: 'WhatsApp Automation', text: 'Native integration with the official WhatsApp Business API for zero-friction lead capture.' },
  { icon: Bot, title: 'Elite AI Engine', text: 'A proprietary LLM trained on millions of Dubai property conversations and market terminology.' },
  { icon: LayoutDashboard, title: 'Real-time Dashboard', text: 'A full performance command center to track conversion, sentiment, and agent activity.' },
  { icon: Route, title: 'Intelligent Routing', text: 'Automatically match every qualified lead to the agent with the right neighborhood expertise.' },
  { icon: BarChart3, title: 'Strategic Analytics', text: 'Deep insights into peak lead times, popular communities, and portfolio performance.' },
  { icon: Languages, title: 'Bilingual Core', text: 'Seamless switching between formal Arabic and international English within a single chat.' },
]

const FAQS = [
  {
    question: 'How does Layla handle off-plan vs. secondary market inquiries?',
    answer:
      'Layla is trained to distinguish between off-plan and secondary market intent, adapting its qualification questions and terminology (DLD fees, Ejari, service charges) to each scenario automatically.',
  },
  {
    question: 'Is the WhatsApp integration official?',
    answer:
      'Yes. Layla connects through the official WhatsApp Business API, ensuring full compliance, message reliability, and a verified business presence for your agency.',
  },
  {
    question: 'Can I customize the qualification questions?',
    answer:
      'Absolutely. You can tailor the qualification logic, tone, and priority scoring to match your agency’s exact criteria from within the dashboard.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader variant="dark" />

      <main>
        {/* Hero */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold">
                Absolute Coverage
              </span>
              <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-foreground text-balance sm:text-5xl">
                Stop Losing Dubai&apos;s Most{' '}
                <span className="text-gold">Valuable Leads</span> to Silence.
              </h1>
              <p className="mt-5 max-w-lg text-pretty text-muted-foreground">
                Reclaim your peace of mind. While the city sleeps, Layla provides 24/7 intelligent
                response, ensuring every inquiry is qualified and nurtured before your competitors
                even wake.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button className="inline-flex h-12 items-center gap-2 rounded-lg bg-navy px-6 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy/90">
                  Start Free Trial
                  <ArrowRight className="size-4" />
                </button>
                <button className="inline-flex h-12 items-center rounded-lg border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                  See how instant response beats the 3 AM silence
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gold/10 blur-2xl" />
              <Image
                src="/layla-dashboard.png"
                alt="Layla AI analytics dashboard"
                width={720}
                height={520}
                className="w-full rounded-2xl border border-border shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* Unanswered commission */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold text-foreground text-balance">
              Your Next Multi-Million AED Commission is Currently{' '}
              <span className="text-gold">Unanswered.</span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              In the ultra-competitive Dubai market, a 10-minute delay is a lost opportunity. While
              you and your team rest, your international buyers are messaging your competitors. Can
              you afford to let that slip away?
            </p>
            <div className="mt-8 flex gap-10">
              <div>
                <p className="font-heading text-4xl font-extrabold text-gold">82%</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  of leads go to the first to reply
                </p>
              </div>
              <div>
                <p className="font-heading text-4xl font-extrabold text-foreground">3 AM</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Peak time for international buyers
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h3 className="font-heading text-xl font-bold text-foreground">Stop the Hemorrhage</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Get a professional assessment of your current lead response performance and discover
              exactly how many opportunities are slipping through the cracks.
            </p>
            <button className="mt-6 h-11 w-full rounded-lg bg-gold text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90">
              Get your free lead health audit
            </button>
          </div>
        </section>

        {/* Anxiety vs Calm */}
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-8">
              <h3 className="font-heading text-xl font-bold text-foreground">
                The Anxiety of the Silent WhatsApp Inbox
              </h3>
              <div className="mt-6 space-y-6">
                {ANXIETY.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                      <item.icon className="size-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-navy p-8 text-navy-foreground">
              <h3 className="font-heading text-xl font-bold">The Calm of Automated Excellence</h3>
              <div className="mt-6 space-y-6">
                {CALM.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold">
                      <item.icon className="size-5" />
                    </div>
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-white/60">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold text-foreground">
            Data-Driven Peace of Mind
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm"
              >
                <p className="font-heading text-4xl font-extrabold text-gold">{s.value}</p>
                <p className="mt-2 font-semibold text-foreground">{s.label}</p>
                <p className="mt-2 text-sm text-muted-foreground">{s.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Blueprint */}
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold text-foreground">
            The Blueprint for Automated Growth
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            From the first message to a signed SPA, Layla handles the heavy lifting of lead
            assessment so you can focus on high-level strategy.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BLUEPRINT.map((b) => (
              <div key={b.title} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                <div className="flex size-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                  <b.icon className="size-5" />
                </div>
                <p className="mt-5 font-heading text-lg font-bold text-foreground">{b.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Engineered for Dubai's Pace */}
        <section className="mt-8 bg-navy py-16 text-navy-foreground">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-heading text-3xl font-bold">Engineered for Dubai&apos;s Pace</h2>
            <p className="mt-3 max-w-xl text-white/60">
              Sophisticated technology designed to meet the elite demands of Dubai&apos;s luxury
              brokerage houses.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-7 transition-colors hover:border-gold/40"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <f.icon className="size-5" />
                  </div>
                  <p className="mt-5 font-heading text-lg font-bold">{f.title}</p>
                  <p className="mt-2 text-sm text-white/60">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <PricingCards />
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Protect your agency. Cancel anytime. 14-day free trial on all plans.
          </p>
        </section>

        {/* Testimonial */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-navy p-10 text-navy-foreground">
            <Quote className="absolute right-8 top-8 size-16 text-white/5" />
            <p className="max-w-3xl text-pretty font-heading text-xl font-medium leading-relaxed sm:text-2xl">
              &quot;Layla AI has completely transformed our response culture. I finally stopped
              worrying about the leads we were missing overnight. We are capturing high-net-worth
              investors at 3:00 AM on a Friday and having them ready for viewings by Saturday
              morning. It&apos;s the competitive edge we needed.&quot;
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-full bg-gold text-lg font-bold text-gold-foreground">
                O
              </div>
              <div>
                <p className="font-semibold">Omar Al-Sayed</p>
                <p className="text-sm text-white/60">Managing Director, Prestige Dubai Realty</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold text-foreground">
            Expert Insights
          </h2>
          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        {/* CTA */}
        <section className="bg-navy py-20 text-navy-foreground">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <TrendingDown className="mx-auto size-8 text-gold" />
            <h2 className="mt-4 font-heading text-3xl font-extrabold sm:text-4xl">
              Ready to Own the Market?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/60">
              Join the elite Dubai agencies leveraging AI to automate their growth. Reserve your
              seat and your peace of mind today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button className="inline-flex h-12 items-center rounded-lg bg-gold px-6 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90">
                Get Started Now
              </button>
              <button className="inline-flex h-12 items-center rounded-lg border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                Book a Strategy Call
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
