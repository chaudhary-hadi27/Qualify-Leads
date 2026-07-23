'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Clock, MessageSquare } from 'lucide-react'
import { OnboardingHeader } from '@/components/shared/onboarding-header'
import { CompactFooter } from '@/components/marketing/site-footer'

export default function VerifyPage() {
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [seconds, setSeconds] = useState(28)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds])

  function handleChange(index: number, value: string) {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...code]
    next[index] = digit
    setCode(next)
    if (digit && index < 5) inputs.current[index + 1]?.focus()
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <OnboardingHeader step={2} brand="none" />

      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e8f5e9]">
            <MessageSquare className="h-7 w-7 text-[#2e7d32]" />
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground text-balance">
            Check WhatsApp for your verification code
          </h1>
          <p className="mt-3 text-muted-foreground">
            We&apos;ve sent a 6-digit code to your WhatsApp number.
          </p>

          <div className="mt-8 flex justify-center gap-3">
            {code.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputs.current[i] = el
                }}
                value={digit}
                inputMode="numeric"
                maxLength={1}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                aria-label={`Digit ${i + 1}`}
                className="h-14 w-12 rounded-xl border border-input bg-secondary/50 text-center text-xl font-semibold text-foreground outline-none transition-all focus:border-blue-500 focus:bg-card focus:ring-2 focus:ring-blue-500/20 sm:h-16 sm:w-14"
              />
            ))}
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            Resend code in{' '}
            <span className="font-semibold text-foreground">
              {`00:${seconds.toString().padStart(2, '0')}`}
            </span>
          </p>

          <Link
            href="/onboarding/agency"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3.5 text-sm font-semibold uppercase tracking-wide text-primary-foreground transition-colors hover:brightness-110"
          >
            Verify &amp; Continue
            <ArrowRight className="h-4 w-4" />
          </Link>

          <p className="mt-6 text-sm text-muted-foreground">
            Didn&apos;t receive it?{' '}
            <Link href="#" className="font-semibold text-gold hover:underline">
              Try email verification instead
            </Link>
          </p>
        </div>
      </main>

      <CompactFooter />
    </div>
  )
}
