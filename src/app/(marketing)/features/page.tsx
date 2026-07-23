import Image from 'next/image'
import {
  ArrowRight,
  Banknote,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Languages,
  Link2,
  MapPin,
  MessageSquare,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react'
import { SiteHeader } from '@/components/marketing/site-header'
import { SiteFooter } from '@/components/marketing/site-footer'

const QUALIFY = [
  {
    icon: Banknote,
    title: 'Budget Range',
    text: 'Identifies exact investment capacity and mortgage readiness.',
  },
  {
    icon: MapPin,
    title: 'Neighborhood Intel',
    text: 'Maps intent to specific communities: Palm Jumeirah, Downtown, Creek Harbour, or Marina.',
  },
  {
    icon: Building2,
    title: 'Buy / Rent',
    text: 'Distinguishes between end-users and portfolio investors immediately.',
  },
]

const ANALYTICS = [
  { label: 'AVG. RESPONSE TIME', value: '0.4s', sub: '99% faster than human average', gold: false },
  { label: 'CONVERSATION VOLUME', value: '12.4k', sub: 'Total chats this month', gold: false },
  { label: 'QUALIFICATION RATE', value: '34%', sub: 'High-intent leads identified', gold: true },
]

const BARS = [45, 62, 38, 80, 55, 70, 48]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader variant="light" />

      <main>
        {/* Hero */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
            <div>
              <span className="inline-block rounded-full border border-gold/40 bg-gold/10 px-4 py-1 text-xs font-semibold tracking-widest text-gold">
                INTELLIGENT AUTOMATION
              </span>
              <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight text-foreground text-balance sm:text-5xl">
                Intelligent Real Estate Automation
              </h1>
              <p className="mt-5 max-w-lg text-pretty text-muted-foreground">
                Meet Layla AI: Your 24/7 digital associate that never sleeps, never forgets a
                follow-up, and speaks the language of Dubai&apos;s elite property market fluently.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="inline-flex h-12 items-center gap-2 rounded-lg bg-navy px-6 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy/90">
                  Request Demo
                  <ArrowRight className="size-4" />
                </button>
                <button className="inline-flex h-12 items-center rounded-lg border-2 border-gold px-6 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/10">
                  View Capabilities
                </button>
              </div>
            </div>

            {/* Status card */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-xl">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-gold text-gold-foreground">
                    <Sparkles className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      System Status
                    </p>
                    <p className="font-heading font-bold text-foreground">Layla Active</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-heading text-2xl font-extrabold text-gold">98%</p>
                  <p className="text-xs text-muted-foreground">Accuracy Score</p>
                </div>
              </div>
              <div className="mt-5 rounded-xl border border-border bg-secondary p-4 text-sm italic text-muted-foreground">
                &quot;I&apos;m looking for a 3-bedroom villa in Dubai Hills, budget 5M AED.
                Available to view this Sunday.&quot;
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-medium text-emerald">
                  Qualified
                </span>
                <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-medium text-gold-foreground">
                  High Intent
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                  Investment
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Bilingual AI Engine */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <Languages className="size-6 text-gold" />
                  <p className="mt-4 font-heading font-bold text-foreground">Native Arabic</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Flawless understanding of Gulf dialects and formal Arabic real estate jargon.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <Globe className="size-6 text-gold" />
                  <p className="mt-4 font-heading font-bold text-foreground">English Expert</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Mastery of global real estate standards for international investors.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-navy p-6 text-navy-foreground">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-heading font-bold">Nuance Recognition</p>
                    <p className="mt-1 text-sm text-white/60">
                      Understands terms like &apos;Off-plan&apos;, &apos;DLD Fees&apos;,
                      &apos;Ejari&apos;, and &apos;Secondary Market&apos; in any context.
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-xs font-medium text-gold">
                      <ShieldCheck className="size-4" />
                      Localized for UAE market
                    </p>
                  </div>
                  <Globe className="size-12 shrink-0 text-white/10" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-3xl font-bold text-foreground">Bilingual AI Engine</h2>
              <p className="mt-4 text-muted-foreground">
                In Dubai&apos;s diverse market, language shouldn&apos;t be a barrier. Layla AI
                switches seamlessly between English and Arabic, maintaining the professional tone
                your brand demands. It&apos;s not just translation; it&apos;s cultural and
                commercial comprehension.
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  'Real-time switching within a single conversation',
                  'Knowledge of Dubai property laws and terminology',
                  '24/7 coverage for global investors across timezones',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                    <CheckCircle2 className="size-5 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* WhatsApp Native Interaction */}
        <section className="bg-navy py-16 text-navy-foreground">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/70">
                <MessageSquare className="size-3.5 text-emerald" />
                Native API Integration
              </span>
              <h2 className="mt-5 font-heading text-3xl font-bold">WhatsApp Native Interaction</h2>
              <p className="mt-4 max-w-md text-white/60">
                No apps to download. No web forms to fill. Layla AI lives where your customers
                already are. Direct integration with your official WhatsApp Business API ensures a
                friction-free experience.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                  <Zap className="size-5 text-gold" />
                  Zero-Friction Entry
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                  <Link2 className="size-5 text-gold" />
                  Official Business Sync
                </div>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/dubai-luxury-apartment.png"
                alt="Luxury Dubai apartment at night"
                width={640}
                height={420}
                className="w-full rounded-2xl object-cover shadow-xl"
              />
              <div className="absolute -bottom-5 left-6 rounded-xl bg-card px-5 py-3 shadow-lg">
                <p className="font-heading text-2xl font-extrabold text-gold">4.2x</p>
                <p className="text-xs text-muted-foreground">Higher Lead Engagement</p>
              </div>
            </div>
          </div>
        </section>

        {/* Smart Qualification Logic */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold text-foreground">
            Smart Qualification Logic
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Stop wasting time on &quot;just looking&quot; inquiries. Layla AI filters and scores
            every lead based on real-world transaction criteria.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {QUALIFY.map((q) => (
              <div key={q.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-foreground">
                  <q.icon className="size-5" />
                </div>
                <p className="mt-4 font-heading font-bold text-foreground">{q.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{q.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-foreground">
                <Clock className="size-5" />
              </div>
              <p className="mt-4 font-heading font-bold text-foreground">Acquisition Timeline</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Urgency detection to prioritize leads closing within 30 days.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full w-[70%] rounded-full bg-gold" />
                </div>
                <span className="text-xs font-semibold text-gold">Urgent</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-6 rounded-2xl bg-navy p-6 text-navy-foreground">
              <div>
                <p className="font-heading font-bold">Qualification Scoring</p>
                <p className="mt-1 text-sm text-white/60">
                  A dynamic score calculated from 12+ variables to ensure your agents focus only on
                  VIP leads.
                </p>
              </div>
              <div
                className="grid size-20 shrink-0 place-items-center rounded-full"
                style={{
                  background:
                    'conic-gradient(var(--gold) 0% 82%, color-mix(in oklab, white 12%, transparent) 82% 100%)',
                }}
              >
                <div className="grid size-16 place-items-center rounded-full bg-navy font-heading text-xl font-extrabold text-gold">
                  82
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Instant Lead Routing */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold text-foreground">
                Instant Lead Routing
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Speed to lead is the #1 factor in conversion. The moment Layla AI identifies a
                high-intent lead, it is automatically routed to the right agent based on
                neighborhood expertise or availability.
              </p>
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-gold/15 text-gold">
                    <Target className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Expert Matching</p>
                    <p className="text-sm text-muted-foreground">
                      Route Palm Jumeirah leads only to Palm-certified specialists.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-4">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-gold/15 text-gold">
                    <Send className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Sub-60s Delivery</p>
                    <p className="text-sm text-muted-foreground">
                      Full conversation history pushed to agent CRM in seconds.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Agent Dashboard · Active Routing
                </p>
                <span className="flex items-center gap-1.5 rounded-full bg-emerald/10 px-2.5 py-1 text-xs font-medium text-emerald">
                  <span className="size-1.5 rounded-full bg-emerald" />
                  LIVE
                </span>
              </div>
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-border bg-secondary p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-full bg-navy text-xs font-bold text-navy-foreground">
                      A
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Ahmed K.{' '}
                        <span className="ml-1 rounded bg-emerald/10 px-1.5 py-0.5 text-xs font-medium text-emerald">
                          Qualified
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground">Dubai Hills · 4.5M Budget</p>
                    </div>
                  </div>
                  <button className="h-8 rounded-lg bg-navy px-4 text-xs font-semibold text-navy-foreground">
                    Accept
                  </button>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-full bg-secondary text-xs font-bold text-foreground">
                      S
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Sarah M.</p>
                      <p className="text-xs text-muted-foreground">Marina · 220k Rent</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">Routed to John</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Analytics & Insights */}
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold text-foreground">
            Analytics &amp; Insights
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Deep visibility into your sales funnel. Track conversation volume, sentiment, and
            conversion rates across your entire organization.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {ANALYTICS.map((a) => (
              <div key={a.label} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {a.label}
                </p>
                <p
                  className={`mt-3 font-heading text-4xl font-extrabold ${
                    a.gold ? 'text-gold' : 'text-foreground'
                  }`}
                >
                  {a.value}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CheckCircle2 className="size-3.5 text-emerald" />
                  {a.sub}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid items-center gap-8 rounded-2xl bg-navy p-8 text-navy-foreground lg:grid-cols-2">
            <div>
              <p className="font-heading text-xl font-bold">Visualize the Future of Your Agency</p>
              <p className="mt-3 text-sm text-white/60">
                Our dashboard gives you the clarity needed to make data-driven decisions. Identify
                peak lead times, popular neighborhoods, and agent performance instantly.
              </p>
              <button className="mt-6 inline-flex h-11 items-center rounded-lg bg-gold px-5 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90">
                Open Insights Panel
              </button>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <p className="mb-4 text-center text-xs font-medium text-white/60">
                Predictive Lead Analytics
              </p>
              <div className="flex h-40 items-end justify-between gap-2">
                {BARS.map((h, i) => (
                  <div
                    key={i}
                    className={`w-full rounded-t ${i === 3 ? 'bg-gold' : 'bg-white/20'}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
            Ready to automate your excellence?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Join the elite Dubai agencies transforming their operations with Layla AI.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="inline-flex h-12 items-center rounded-lg bg-navy px-6 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy/90">
              Get Started Now
            </button>
            <button className="inline-flex h-12 items-center rounded-lg border-2 border-gold px-6 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/10">
              Talk to Sales
            </button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
