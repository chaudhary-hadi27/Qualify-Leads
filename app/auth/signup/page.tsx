'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  ChevronDown,
  KeyRound,
  LayoutGrid,
  LogIn,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react'
import { GoogleIcon, UaeFlag } from '@/components/icons'

const SIDEBAR_ICONS = [LayoutGrid, Users, Building2, HelpCircle]

export default function SignupPage() {
  const [agreed, setAgreed] = useState(false)
  const [showBanner, setShowBanner] = useState(true)
  const [form, setForm] = useState({ company: '', name: '', email: '', phone: '', password: '' })
  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!agreed) return
    setLoading(true)
    setStatus(null)

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form }),
      })
      const data = await response.json()
      if (!response.ok || !data.ok) {
        throw new Error(data.message ?? 'Unable to create account')
      }
      setStatus('Account created. You can now sign in to your workspace.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Continue banner */}
      {showBanner && (
        <div className="flex items-center justify-between bg-navy px-5 py-2.5 text-sm text-navy-foreground sm:px-8">
          <span className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold-bright" />
            Welcome back — continue where you left off
          </span>
          <button
            type="button"
            onClick={() => setShowBanner(false)}
            aria-label="Dismiss"
            className="text-navy-foreground/70 transition-colors hover:text-navy-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden w-14 shrink-0 flex-col items-center gap-6 self-stretch bg-navy py-6 md:flex">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gold-bright text-sm font-bold text-navy">
            L
          </span>
          {SIDEBAR_ICONS.map((Icon, i) => (
            <Icon key={i} className="h-5 w-5 text-navy-foreground/50" />
          ))}
        </aside>

        {/* Main */}
        <div className="flex-1">
          {/* Header */}
          <header className="flex items-center gap-4 border-b border-border px-5 py-4 sm:px-8">
            <span className="text-xl font-extrabold tracking-tight">Layla AI</span>
            <div className="mx-auto flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Step 1 of 9
              </span>
              <div className="h-1.5 w-40 overflow-hidden rounded-full bg-border sm:w-72">
                <div className="h-full w-[11%] rounded-full bg-gold" />
              </div>
            </div>
            <Link
              href="#"
              className="hidden items-center gap-1.5 text-sm font-medium text-gold hover:underline sm:flex"
            >
              Save and continue later
              <ArrowRight className="h-4 w-4" />
            </Link>
          </header>

          <main className="px-5 py-10 sm:px-8">
            <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Create your Layla AI account
              </h1>
              <p className="mt-2 text-muted-foreground">
                Enter your details to begin your journey with Dubai&apos;s leading real estate AI
                platform.
              </p>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <GoogleIcon className="h-5 w-5" />
                  Continue with Google
                </button>
                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <KeyRound className="h-5 w-5" />
                  Continue with Passkey
                </button>
              </div>

              <div className="my-7 flex items-center gap-4">
                <span className="h-px flex-1 bg-border" />
                <span className="text-xs font-medium text-muted-foreground">OR</span>
                <span className="h-px flex-1 bg-border" />
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <Field label="Agency Name">
                  <input
                    type="text"
                    placeholder="e.g. Prestige Properties Dubai"
                    className={inputClass}
                    value={form.company}
                    onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                  />
                </Field>

                <Field label="Owner Full Name">
                  <input
                    type="text"
                    placeholder="John Doe"
                    className={inputClass}
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Email">
                    <input
                      type="email"
                      placeholder="john@agency.com"
                      className={inputClass}
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    />
                  </Field>
                  <Field label="Phone Number">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        className="flex shrink-0 items-center gap-1.5 rounded-lg border border-input bg-secondary px-3 text-sm font-medium"
                      >
                        <UaeFlag className="h-4 w-6 rounded-sm" />
                        +971
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      </button>
                      <input
                        type="tel"
                        placeholder="50 123 4567"
                        className={inputClass}
                        value={form.phone}
                        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Password">
                    <input
                      type="password"
                      placeholder="••••••••"
                      className={inputClass}
                      value={form.password}
                      onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                    />
                  </Field>
                  <Field label="Confirm Password">
                    <input type="password" placeholder="••••••••" className={inputClass} />
                  </Field>
                </div>

                <label className="flex items-start gap-3 text-sm text-foreground">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-input accent-gold"
                  />
                  <span>
                    I agree to the{' '}
                    <Link href="/auth/terms" className="font-medium text-gold hover:underline">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="/auth/privacy" className="font-medium text-gold hover:underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!agreed || loading}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3.5 text-sm font-semibold transition-all ${
                    agreed && !loading
                      ? 'bg-primary text-primary-foreground hover:brightness-110'
                      : 'cursor-not-allowed bg-primary/40 text-primary-foreground/70'
                  }`}
                >
                  {loading ? 'Creating account…' : 'Create Account'}
                  <LogIn className="h-4 w-4" />
                </button>
                {status && <p className="text-center text-sm text-muted-foreground">{status}</p>}
              </form>

              <div className="my-7 h-px bg-border" />

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/auth/login" className="font-medium text-gold hover:underline">
                  Log in
                </Link>
              </p>
            </div>

            {/* Trust badges */}
            <div className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-6 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> GDPR Compliant
              </span>
              <span className="flex items-center gap-2">
                <KeyRound className="h-4 w-4" /> 256-bit Encrypted
              </span>
              <span className="flex items-center gap-2">
                <Star className="h-4 w-4" /> Dubai Real Estate Board Certified
              </span>
            </div>
          </main>

          <footer className="border-t border-border px-5 py-6 sm:px-8">
            <div className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
              <p>© 2024 Layla AI. All rights reserved. Built for Dubai Real Estate.</p>
              <nav className="flex gap-6">
                <Link href="/auth/privacy" className="hover:text-foreground">
                  Privacy Policy
                </Link>
                <Link href="/auth/terms" className="hover:text-foreground">
                  Terms of Service
                </Link>
                <Link href="#" className="hover:text-foreground">
                  Contact Support
                </Link>
              </nav>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}

const inputClass =
  'w-full rounded-lg border border-input bg-secondary px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-gold focus:bg-card focus:ring-2 focus:ring-gold/20'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      {children}
    </div>
  )
}
