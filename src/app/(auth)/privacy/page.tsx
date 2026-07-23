import Link from 'next/link'
import {
  AtSign,
  Database,
  Download,
  FileText,
  MapPin,
  MessageSquare,
  PencilLine,
  ShieldCheck,
  Trash2,
  Workflow,
} from 'lucide-react'
import { AppNav } from '@/components/marketing/app-nav'

const SIDEBAR = [
  { label: 'Data We Collect', icon: Database },
  { label: 'WhatsApp Usage', icon: MessageSquare },
  { label: 'Storage & Security', icon: ShieldCheck },
  { label: 'Your Rights', icon: FileText },
  { label: 'Third-Party Services', icon: Workflow },
  { label: 'Contact Us', icon: AtSign },
]

const THIRD_PARTIES = [
  { name: 'WhatsApp Business', body: 'Meta Platform integration for messaging infrastructure.' },
  { name: 'AWS Cloud', body: 'Primary hosting and database architecture.' },
  { name: 'OpenAI', body: 'Processing of natural language queries (Anonymized).' },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <AppNav />

      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[260px_1fr]">
        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Navigation
            </p>
            <nav className="mt-4 space-y-1">
              {SIDEBAR.map(({ label, icon: Icon }, i) => (
                <Link
                  key={label}
                  href="#"
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    i === SIDEBAR.length - 1
                      ? 'bg-accent font-medium text-foreground'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 rounded-xl bg-navy p-5 text-navy-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <ShieldCheck className="h-4 w-4 text-gold-bright" />
              </span>
              <p className="mt-3 text-sm font-semibold">Need clarification?</p>
              <p className="mt-1 text-xs text-navy-foreground/70">
                Our legal team is available for specific inquiries regarding GDPR/DIFC compliance.
              </p>
              <Link href="#" className="mt-3 inline-block text-xs font-semibold text-gold-bright">
                Read FAQ →
              </Link>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Privacy Policy</h1>
          <p className="mt-2 text-muted-foreground">Effective Date: October 24, 2024</p>
          <div className="mt-4 h-0.5 w-16 rounded-full bg-gold" />

          <Section icon={Database} title="Data We Collect">
            <p className="text-muted-foreground">
              To provide elite real estate automation services, Layla AI collects specific data
              types necessary for operation:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">Identity Data:</strong> Full name, professional
                title, and real estate license numbers.
              </li>
              <li>
                <strong className="text-foreground">Contact Data:</strong> Business email addresses,
                phone numbers, and WhatsApp IDs.
              </li>
              <li>
                <strong className="text-foreground">Property Data:</strong> Details of listings
                shared through the platform, including pricing, location, and images.
              </li>
              <li>
                <strong className="text-foreground">Technical Data:</strong> IP addresses, browser
                types, and platform usage metrics collected during interactions with our dashboard.
              </li>
            </ul>

            <div className="mt-6 rounded-2xl bg-secondary/60 p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <MessageSquare className="h-5 w-5 text-gold" />
                How We Use WhatsApp Conversation Data
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Layla AI&apos;s core engine operates on the WhatsApp Business API. We process
                conversation data to:
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <InfoCard title="Automated Responses" body="Synthesizing intelligent replies based on your existing property knowledge base." />
                <InfoCard title="Lead Qualification" body="Categorizing buyer/seller intent using proprietary NLP algorithms." />
              </div>
              <p className="mt-4 text-xs italic text-muted-foreground">
                Note: We do not sell conversation data to third-party advertisers. All data is used
                strictly for your specific instance of Layla AI.
              </p>
            </div>
          </Section>

          <Section icon={ShieldCheck} title="Data Storage & Security">
            <p className="text-muted-foreground">
              Security is paramount in the Dubai real estate sector. We employ industrial-grade
              protection:
            </p>
            <div className="mt-4 space-y-3">
              <CheckItem
                title="End-to-End Encryption"
                body="All data in transit is protected via TLS 1.3 encryption protocols."
              />
              <CheckItem
                title="Regional Compliance"
                body="Data centers are located in compliant regions ensuring adherence to local UAE data sovereignty laws."
              />
            </div>
          </Section>

          <Section icon={FileText} title="Your Rights">
            <p className="text-muted-foreground">
              As a user of Layla AI, you have full control over your professional data:
            </p>
            <div className="mt-4 space-y-3">
              <RightRow icon={PencilLine} text="The right to correct inaccurate professional information." />
              <RightRow icon={FileText} text="The right to request permanent deletion of your lead database." />
              <RightRow icon={Download} text="The right to export your data in a portable CSV format." />
            </div>
          </Section>

          <Section icon={Workflow} title="Third-Party Services">
            <p className="text-muted-foreground">
              We integrate with established partners to ensure system stability.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {THIRD_PARTIES.map((p) => (
                <div key={p.name} className="rounded-xl border border-border p-5 text-center">
                  <h3 className="font-semibold text-foreground">{p.name}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section icon={AtSign} title="Contact Us">
            <div className="rounded-2xl bg-navy p-6 text-navy-foreground sm:p-8">
              <p className="font-medium">
                Questions regarding our privacy framework or data handling practices?
              </p>
              <div className="mt-4 space-y-2 text-sm text-navy-foreground/80">
                <p className="flex items-center gap-2">
                  <AtSign className="h-4 w-4 text-gold-bright" />
                  legal@layla-ai.com
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold-bright" />
                  DIFC Innovation Hub, Dubai, UAE
                </p>
              </div>
              <button
                type="button"
                className="mt-5 rounded-lg bg-gold-bright px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:brightness-95"
              >
                Submit Privacy Inquiry
              </button>
            </div>
          </Section>
        </main>
      </div>

      <footer className="border-t border-border bg-secondary/40">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:grid-cols-3 sm:px-8">
          <div>
            <span className="text-lg font-bold">Layla AI</span>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              The elite real estate engine for modern brokers. Operating from Dubai: 09:00 - 18:00
              GST. Avg response: &lt; 5 mins.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">© 2024 Layla AI. All rights reserved.</p>
          </div>
          <FooterCol title="Resources" links={['Support Hub', 'Developer API', 'Product Roadmap']} />
          <FooterCol title="Legal" links={['Privacy Policy', 'Terms of Service', 'Cookie Policy']} />
        </div>
      </footer>
    </div>
  )
}

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary">
          <Icon className="h-4 w-4 text-foreground" />
        </span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function InfoCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      <p className="mt-1 text-xs text-muted-foreground">{body}</p>
    </div>
  )
}

function CheckItem({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex items-start gap-3">
      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
      <div>
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground">{body}</p>
      </div>
    </div>
  )
}

function RightRow({
  icon: Icon,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>
  text: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
      <Icon className="h-4 w-4 text-gold" />
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  )
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l}>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
