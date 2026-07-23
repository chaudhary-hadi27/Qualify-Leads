'use client'

import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export type FaqItem = { question: string; answer: string }

export function FaqAccordion({
  items,
  variant = 'light',
}: {
  items: FaqItem[]
  variant?: 'light' | 'dark'
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const dark = variant === 'dark'

  return (
    <div className="flex flex-col gap-4">
      {items.map((item, i) => {
        const open = openIndex === i
        return (
          <div
            key={item.question}
            className={cn(
              'overflow-hidden rounded-xl border transition-colors',
              dark ? 'border-white/10 bg-white/5' : 'border-border bg-card',
            )}
          >
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={open}
            >
              <span
                className={cn(
                  'font-semibold',
                  dark ? 'text-white' : 'text-foreground',
                )}
              >
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  'size-5 shrink-0 transition-transform',
                  open && 'rotate-180',
                  dark ? 'text-white/60' : 'text-muted-foreground',
                )}
              />
            </button>
            <div
              className={cn(
                'grid transition-all duration-300',
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={cn(
                    'px-6 pb-5 text-sm leading-relaxed',
                    dark ? 'text-white/60' : 'text-muted-foreground',
                  )}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
