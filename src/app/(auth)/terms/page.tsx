import Link from 'next/link'
import { AppNav } from '@/components/marketing/app-nav'

const TOC = [
  'Account Terms',
  'Acceptable Use',
  'WhatsApp Data Handling',
  'Billing & Cancellation',
  'Limitation of Liability',
]

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <AppNav />

      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[260px_1fr]">
        {/* TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Table of Contents
            </p>
            <nav className="mt-4 space-y-1">
              {TOC.map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {item}
                </Link>
              ))}
            </nav>

            <div className="mt-6 rounded-xl border border-border bg-card p-5">
              <p className="text-sm font-semibold text-foreground">Need legal help?</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Contact our compliance team for specific inquiries.
              </p>
              <Link href="#" className="mt-3 inline-block text-xs font-semibold text-gold">
                legal@layla.ai
              </Link>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Terms of Service</h1>
          <p className="mt-2 text-muted-foreground">Effective Date: October 24, 2024</p>
          <div className="mt-6 h-px w-full bg-border" />

          <Clause number="1" title="Account Terms">
            <p>
              To access the Layla AI Elite Real Estate Engine, you must be at least 18 years of age
              and possess the legal authority to enter into these terms. You are responsible for
              maintaining the confidentiality of your account credentials.
            </p>
            <p>
              Each account is strictly for individual or corporate entity use as defined in your
              specific licensing agreement. Redistribution of AI-generated insights or scraping of
              our database without explicit written consent is strictly prohibited.
            </p>
            <ul className="ml-5 list-disc space-y-2">
              <li>You must provide accurate and complete registration information.</li>
              <li>Automated account creation (bots) is prohibited.</li>
              <li>One person or entity may not maintain more than one free trial account.</li>
            </ul>
          </Clause>

          <Clause number="2" title="Acceptable Use">
            <p>
              Layla AI is built for the professional real estate market. We maintain a zero-tolerance
              policy for activities that compromise the integrity of our platform or the privacy of
              property owners and buyers.
            </p>
            <p className="font-medium text-foreground">Prohibited actions include:</p>
            <ol className="ml-5 list-decimal space-y-2">
              <li>Using the AI to generate discriminatory property listings or marketing materials.</li>
              <li>Attempting to reverse-engineer the Layla AI proprietary lead-scoring algorithms.</li>
              <li>Simulating human behavior for the purpose of deceptive lead generation.</li>
              <li>Uploading malware, viruses, or any code of a destructive nature.</li>
            </ol>
          </Clause>

          <Clause number="3" title="WhatsApp Data Handling">
            <div className="rounded-r-xl border-l-4 border-gold bg-accent/50 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Notice on Messaging Integration
              </p>
              <p className="mt-3 text-muted-foreground">
                Layla AI integrates with official WhatsApp Business APIs to facilitate real-time
                communication between agents and leads. By enabling this feature, you acknowledge and
                agree to the following.
              </p>
            </div>
          </Clause>

          <Clause number="4" title="Billing & Cancellation">
            <p>
              Subscriptions renew automatically at the end of each billing cycle. You may cancel at
              any time from your dashboard; access remains active until the end of the current paid
              period. Free trials convert to paid plans unless cancelled before the trial ends.
            </p>
          </Clause>

          <Clause number="5" title="Limitation of Liability">
            <p>
              Layla AI provides lead qualification tools "as is" and does not guarantee specific
              sales outcomes. To the maximum extent permitted by law, Layla AI shall not be liable
              for indirect or consequential damages arising from the use of the platform.
            </p>
          </Clause>
        </main>
      </div>
    </div>
  )
}

function Clause({
  number,
  title,
  children,
}: {
  number: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-foreground">
        {number}. {title}
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  )
}
