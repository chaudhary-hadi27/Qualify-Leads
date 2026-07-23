'use client'

import Link from 'next/link'
import { Send, CheckCircle, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">L</span>
            </div>
            <h1 className="text-lg font-bold text-foreground">Layla AI</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              Documentation
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </button>
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Language Selector */}
      <div className="bg-muted/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-8 py-3 flex items-center gap-4">
          <span className="text-sm text-muted-foreground uppercase tracking-wide">Preview Language</span>
          <button className="px-3 py-1 bg-card border border-border rounded text-sm font-medium text-foreground hover:bg-muted transition-colors">
            English
          </button>
          <button className="px-3 py-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Arabic
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex-1 grid grid-cols-2 gap-16 items-center py-16 px-8">
        {/* Left Column - Chat Interface */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-wider">Pre-Qualification Engine</h2>
            <div className="flex items-baseline gap-2">
              <h1 className="text-5xl font-bold text-foreground">Layla only</h1>
              <span className="text-5xl font-bold text-primary">qualifies</span>
            </div>
            <div className="text-5xl font-bold text-foreground leading-tight">
              — your agents always close.
            </div>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Layla works 24/7 in your voice, ensuring every lead is ready for your team by gathering critical data points automatically.
          </p>

          {/* Chat Mockup */}
          <div className="bg-sidebar border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">L</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Layla Assistant</p>
                <p className="text-xs text-green-400 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  Online & Qualifying
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="space-y-3 max-h-64 overflow-y-auto">
              <div className="bg-card rounded-lg p-4 text-sm text-foreground">
                Hi, I saw a 3-bed villa in Dubai Hills on your website. Is it still available?
              </div>
              <div className="bg-green-500/20 rounded-lg p-4 text-sm text-green-300 ml-8">
                Yes! We have two 3-bed units available in Maple 2. To help you better, what&apos;s your approximate budget for this purchase?
              </div>
              <div className="bg-card rounded-lg p-4 text-sm text-foreground">
                Around 4.5M to 5M AED. We&apos;re looking to move before the new school term in September.
              </div>
              <div className="bg-green-500/20 rounded-lg p-4 text-sm text-green-300 ml-8">
                Perfect. That fits well within our current listings. Are you interested in premium amenities like private beach access?
              </div>
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 pt-4 border-t border-border">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 bg-muted border border-border rounded px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
              <button className="p-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Features */}
        <div className="space-y-12">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">What Layla Will Capture</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                'Budget Range',
                'Location Preference',
                'Purchase Intent',
                'Move Timeline',
              ].map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <button className="w-full px-6 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold text-lg transition-colors flex items-center justify-center gap-2">
            Activate WhatsApp Number
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="text-center text-sm text-muted-foreground">
            Not ready yet? Explore the dashboard first
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 py-6 px-8">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p className="mb-3">© 2024 LAYLA AI. EXCELLENCE IN DUBAI REAL ESTATE.</p>
          <div className="flex items-center justify-center gap-4">
            <span>SECURITY: AES-256 ENCRYPTED</span>
            <span>AVG RESPONSE: &lt; 2 MINS</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
