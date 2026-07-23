'use client'

import { ChevronDown, Send } from 'lucide-react'
import { useState } from 'react'

const labelClass = 'mb-2 block text-xs font-semibold uppercase tracking-wide text-muted-foreground'
const fieldClass =
  'h-11 w-full rounded-lg border border-border bg-secondary px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/30'

export function SupportForm() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <h2 className="font-heading text-2xl font-bold text-foreground">Send us a Message</h2>
      <form
        className="mt-6 space-y-5"
        onSubmit={(e) => {
          e.preventDefault()
          setSubmitted(true)
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={labelClass}>
              Full Name
            </label>
            <input id="fullName" className={fieldClass} placeholder="John Doe" />
          </div>
          <div>
            <label htmlFor="agency" className={labelClass}>
              Agency Name
            </label>
            <input id="agency" className={fieldClass} placeholder="Elite Realty" />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className={fieldClass}
              placeholder="john@agency.com"
            />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone Number
            </label>
            <input id="phone" className={fieldClass} placeholder="+971 50 000 0000" />
          </div>
        </div>

        <div>
          <label htmlFor="type" className={labelClass}>
            Message Type
          </label>
          <div className="relative">
            <select
              id="type"
              className={`${fieldClass} appearance-none pr-10`}
              defaultValue="Sales Inquiry"
            >
              <option>Sales Inquiry</option>
              <option>Technical Support</option>
              <option>Billing Question</option>
              <option>Partnership</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Your Message
          </label>
          <textarea
            id="message"
            rows={5}
            className="w-full resize-none rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/30"
            placeholder="How can our team assist you today?"
          />
        </div>

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gold text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
        >
          <Send className="size-4" />
          {submitted ? 'Message Sent' : 'Send Message'}
        </button>
      </form>
    </div>
  )
}
