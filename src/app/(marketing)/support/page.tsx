import Image from 'next/image'
import { Calendar, Mail, MessageCircle, MessageSquare } from 'lucide-react'
import { SiteHeader } from '@/components/marketing/site-header'
import { SiteFooter } from '@/components/marketing/site-footer'
import { FaqAccordion } from '@/components/marketing/faq-accordion'
import { SupportForm } from '@/components/marketing/support-form'

const FAQS = [
  {
    question: 'How is billing calculated for my agency?',
    answer:
      'Billing is based on your selected plan tier and the number of active agent seats. All plans are billed monthly in AED with no hidden fees, and you can upgrade or downgrade at any time.',
  },
  {
    question: 'What is the cancellation policy?',
    answer:
      'You can cancel anytime from your dashboard. Your plan remains active until the end of the current billing cycle, and we do not charge cancellation fees.',
  },
  {
    question: 'How does the WhatsApp AI integration work?',
    answer:
      'Layla AI connects directly to your official WhatsApp Business API. Once linked, it responds to inbound leads instantly in Arabic or English, qualifies them, and routes hot leads to the right agent.',
  },
  {
    question: 'Is Layla AI compliant with UAE RERA and Data laws?',
    answer:
      'Yes. Layla AI is fully compliant with UAE RERA regulations and local data protection laws. All conversations and lead data are stored securely within compliant infrastructure.',
  },
]

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader variant="dark" />

      <main>
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-8 sm:px-6">
          <h1 className="font-heading text-4xl font-bold text-foreground sm:text-5xl">
            We&apos;re Here to Help
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-muted-foreground">
            Experience elite support for your real estate operations. Our Dubai-based team is ready
            to assist you with any inquiries.
          </p>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
          <SupportForm />

          <div className="flex flex-col gap-6">
            {/* WhatsApp */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <MessageCircle className="size-6" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    WhatsApp Support
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Immediate assistance for ongoing real estate operations.
                  </p>
                </div>
              </div>
              <button className="mt-5 h-11 w-full rounded-lg border-2 border-emerald text-sm font-semibold text-emerald transition-colors hover:bg-emerald/5">
                Chat with our team
              </button>
            </div>

            {/* Email */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-foreground">
                  <Mail className="size-6" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground">Email Us</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Detailed inquiries or document submissions.
                  </p>
                  <a
                    href="mailto:support@laylaai.com"
                    className="mt-2 inline-block text-sm font-semibold text-gold hover:underline"
                  >
                    support@laylaai.com
                  </a>
                </div>
              </div>
            </div>

            {/* Book demo */}
            <div className="rounded-2xl bg-navy p-6 text-navy-foreground shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold">
                  <Calendar className="size-6" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold">Book a Demo Call</h3>
                  <p className="mt-1 text-sm text-white/60">
                    See how Layla AI can transform your lead management.
                  </p>
                </div>
              </div>
              <button className="mt-5 h-11 w-full rounded-lg bg-gold text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90">
                Schedule Time
              </button>
            </div>

            {/* Location image */}
            <div className="relative overflow-hidden rounded-2xl shadow-sm">
              <Image
                src="/dubai-operations-center.png"
                alt="Layla AI Dubai Operations Center"
                width={640}
                height={360}
                className="h-56 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              <div className="absolute bottom-4 left-5 text-navy-foreground">
                <p className="font-heading font-bold">Dubai Operations Center</p>
                <p className="text-sm text-white/80">Downtown Dubai, UAE</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-center text-muted-foreground">
            Everything you need to know about Layla AI&apos;s engine.
          </p>
          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>
        </section>
      </main>

      <SiteFooter variant="light" />

      {/* Floating chat button */}
      <button
        aria-label="Open chat"
        className="fixed bottom-6 right-6 flex size-14 items-center justify-center rounded-full bg-gold text-gold-foreground shadow-lg transition-transform hover:scale-105"
      >
        <MessageSquare className="size-6" />
      </button>
    </div>
  )
}
