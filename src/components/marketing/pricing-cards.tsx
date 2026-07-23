import { Ban, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

type Plan = {
  name: string
  blurb: string
  price: string
  priceLabel?: string
  suffix?: string
  cta: string
  highlighted?: boolean
  features: { label: string; included: boolean }[]
}

const PLANS: Plan[] = [
  {
    name: 'STARTER',
    blurb: 'For boutique agencies.',
    price: '1,499',
    priceLabel: 'AED',
    suffix: '/mo',
    cta: 'Get Started',
    features: [
      { label: 'Up to 500 inquiries', included: true },
      { label: '5 Agent Seats', included: true },
      { label: 'Standard AI Model', included: true },
      { label: 'Advanced Bilingual Model', included: false },
    ],
  },
  {
    name: 'GROWTH',
    blurb: 'For established brokerage houses.',
    price: '3,999',
    priceLabel: 'AED',
    suffix: '/mo',
    cta: 'Choose Growth',
    highlighted: true,
    features: [
      { label: 'Unlimited inquiries', included: true },
      { label: '25 Agent Seats', included: true },
      { label: 'Advanced Bilingual Model', included: true },
      { label: 'CRM Integrations', included: true },
    ],
  },
  {
    name: 'ELITE',
    blurb: 'For multinational conglomerates.',
    price: 'Custom Pricing',
    cta: 'Contact Sales',
    features: [
      { label: 'Custom Training', included: true },
      { label: 'Unlimited Seats', included: true },
      { label: 'Dedicated Account Manager', included: true },
      { label: 'API Access', included: true },
    ],
  },
]

export function PricingCards() {
  return (
    <div className="grid items-start gap-6 md:grid-cols-3">
      {PLANS.map((plan) => (
        <div
          key={plan.name}
          className={cn(
            'relative rounded-2xl border bg-card p-7 shadow-sm',
            plan.highlighted
              ? 'border-gold ring-1 ring-gold md:-mt-4 md:pb-10'
              : 'border-border',
          )}
        >
          {plan.highlighted && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-semibold tracking-wide text-gold-foreground">
              MOST POPULAR
            </span>
          )}
          <p className="text-sm font-bold tracking-widest text-foreground">{plan.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{plan.blurb}</p>

          <div className="mt-6">
            {plan.priceLabel ? (
              <p className="flex items-baseline gap-1">
                <span className="text-xs font-medium text-muted-foreground">
                  {plan.priceLabel}
                </span>
                <span className="font-heading text-4xl font-extrabold text-foreground">
                  {plan.price}
                </span>
                <span className="text-sm text-muted-foreground">{plan.suffix}</span>
              </p>
            ) : (
              <p className="font-heading text-2xl font-extrabold text-foreground">{plan.price}</p>
            )}
          </div>

          <ul className="mt-6 space-y-3">
            {plan.features.map((f) => (
              <li
                key={f.label}
                className={cn(
                  'flex items-center gap-3 text-sm',
                  f.included ? 'text-foreground' : 'text-muted-foreground/60',
                )}
              >
                {f.included ? (
                  <Check className="size-4 shrink-0 text-gold" />
                ) : (
                  <Ban className="size-4 shrink-0 text-muted-foreground/50" />
                )}
                {f.included && f.label === 'Unlimited inquiries' ? (
                  <span>
                    <strong className="font-semibold">Unlimited</strong> inquiries
                  </span>
                ) : f.included && f.label === 'Advanced Bilingual Model' && plan.highlighted ? (
                  <strong className="font-semibold">Advanced Bilingual Model</strong>
                ) : (
                  f.label
                )}
              </li>
            ))}
          </ul>

          <button
            className={cn(
              'mt-7 h-11 w-full rounded-lg text-sm font-semibold transition-colors',
              plan.highlighted
                ? 'bg-navy text-navy-foreground hover:bg-navy/90'
                : 'border border-border bg-background text-foreground hover:bg-secondary',
            )}
          >
            {plan.cta}
          </button>
        </div>
      ))}
    </div>
  )
}
