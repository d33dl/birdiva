'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { SectionEyebrow, FooterCTA, Pill } from '@/components/marketing/shared'
import { LiquidGradient } from '@/components/marketing/LiquidGradient'

export function ProductContent() {
  return (
    <>
      {/* Hero — liquid gradient */}
      <section className="landing-hero">
        <LiquidGradient scheme="blue" />
        <div className="landing-hero-inner">
          <h1 className="landing-hero-title">
            The AI-powered GTM engine, built in-house
          </h1>
          <p className="landing-hero-desc">
            Upload your pitch deck. Get market research, ICP definition, account targeting, and campaign launch — in a single workflow.
          </p>
          <div className="landing-hero-actions">
            <Link href="/contact">
              <Button variant="primary">Book a strategy call &rarr;</Button>
            </Link>
            <Link href="/pricing">
              <Button variant="secondary">See pricing</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Product screenshot */}
      <section style={{ padding: '0 40px 120px' }}>
        <div className="max-w-[1280px] mx-auto">
          <img
            src="/product-dashboard.png"
            alt="Birdiva outreach dashboard showing campaign performance"
            className="landing-product-screenshot"
          />
        </div>
      </section>

      {/* Features */}
      <section className="landing-section landing-section--light" style={{ background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="What it does" right="06 capabilities" />
          {FEATURES.map((f) => (
            <div key={f.n} className="landing-feature-row grid grid-cols-1 lg:grid-cols-[64px_1fr_1.4fr] gap-8 lg:gap-12 items-start">
              <span className="gradient-text landing-feature-num">{f.n}</span>
              <h3 className="landing-feature-title">
                <span className="gradient-text">{f.h}</span> {f.h2}
              </h3>
              <div>
                <p className="landing-feature-desc">{f.d}</p>
                <div className="flex gap-2 flex-wrap">
                  {f.pills.map(p => <Pill key={p}>{p}</Pill>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FooterCTA title="Want to see your" highlight="own deck turned into a campaign?" buttonLabel="Request a demo" href="/contact" />
    </>
  )
}

const FEATURES = [
  { n: '01', h: 'Complete', h2: 'market research', d: 'Competitive landscape, market sizing, and buying triggers — mapped automatically.', pills: ['Market sizing', 'Competitive landscape', 'Buying triggers'] },
  { n: '02', h: 'Identify', h2: 'high-intent markets', d: 'Segments ranked by intent signal and win-likelihood.', pills: ['Intent scoring', 'Win-likelihood', 'Segment ranking'] },
  { n: '03', h: 'ICP', h2: 'portfolio, end to end', d: 'Industry to titles to per-segment value propositions — structured as a portfolio.', pills: ['Industry → segment', 'Titles & roles', 'Per-segment value props'] },
  { n: '04', h: 'Account-based', h2: 'research', d: 'Accounts showing buying intent and trigger signals, scored and ready.', pills: ['Buying-intent signals', 'Trigger detection', 'Account scoring'] },
  { n: '05', h: 'Build', h2: 'relevant content per lead', d: 'Context-aware messaging referencing company, role, and trigger. At scale.', pills: ['1:1 messaging', 'Context-aware', 'Multi-thread sequences'] },
  { n: '06', h: 'Launch on', h2: 'LinkedIn, instantly', d: 'Campaign goes live with sequencing, follow-ups, and reply routing handled.', pills: ['LinkedIn-native', 'Auto-sequencing', 'Reply routing'] },
]
