'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { SectionEyebrow, FooterCTA, Pill } from '@/components/marketing/shared'
import { LiquidGradient } from '@/components/marketing/LiquidGradient'

export function SolutionsContent() {
  return (
    <>
      {/* Hero */}
      <section className="landing-hero">
        <LiquidGradient scheme="purple" />
        <div className="landing-hero-inner">
          <h1 className="landing-hero-title">
            One GTM engine. Two ways to put it to work.
          </h1>
          <p className="landing-hero-desc">
            Founders use Birdiva to go from zero to first leads without hiring a sales team. Agencies use it to win clients with a researched go-to-market already in hand.
          </p>
          <div className="landing-hero-actions">
            <Link href="#founders">
              <Button variant="primary">For founders &rarr;</Button>
            </Link>
            <Link href="#agencies">
              <Button variant="secondary">For sales agencies</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Solution 01 — founders */}
      <section id="founders" className="landing-section landing-section--light landing-anchor" style={{ background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="Solution 01" right="Tech founders" />
          <h2 className="landing-section-title landing-section-title--lg" style={{ maxWidth: '22ch' }}>
            No sales team? Go from <span className="gradient-text">GTM to first leads</span> anyway.
          </h2>
          <p className="landing-solution-lead">
            You built the product. Birdiva builds the go-to-market around it, then launches the campaigns that put it in front of buyers.
          </p>
          <FeatureRows rows={FOUNDER_ROWS} />
          <div className="landing-hero-actions landing-solution-actions">
            <Link href="/#start">
              <Button variant="primary">Generate my GTM &rarr;</Button>
            </Link>
            <Link href="/pricing">
              <Button variant="secondary">See pricing</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Solution 02 — sales agencies */}
      <section id="agencies" className="landing-section landing-section--light landing-anchor" style={{ background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="Solution 02" right="Sales agencies" />
          <h2 className="landing-section-title landing-section-title--lg" style={{ maxWidth: '22ch' }}>
            Walk into the client meeting with <span className="gradient-text">the GTM already built.</span>
          </h2>
          <p className="landing-solution-lead">
            Generate a researched go-to-market for each prospect before you pitch. Show them their market, their ICP and their target accounts on the first call.
          </p>
          <FeatureRows rows={AGENCY_ROWS} />

          <h3 className="landing-solution-subtitle">Use as much of Birdiva as you need.</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AGENCY_MODES.map(m => (
              <div key={m.n} className="glass-card landing-path-card">
                <div className="landing-path-header">
                  <span className="landing-path-num">{m.n}</span>
                  <span className="landing-path-tag">{m.tag}</span>
                </div>
                <h4 className="landing-path-heading">{m.h}</h4>
                <p className="landing-path-desc">{m.d}</p>
                <ul className="landing-path-list">
                  {m.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="landing-hero-actions landing-solution-actions">
            <Link href="/contact">
              <Button variant="primary">Talk to us about agency plans &rarr;</Button>
            </Link>
          </div>
        </div>
      </section>

      <FooterCTA title="Founder or agency —" highlight="start with one generation." buttonLabel="Book a strategy call" href="/contact" />
    </>
  )
}

type Row = { n: string; h: string; h2: string; d: string; pills: string[] }

function FeatureRows({ rows }: { rows: Row[] }) {
  return (
    <div>
      {rows.map(r => (
        <div key={r.n} className="landing-feature-row grid grid-cols-1 lg:grid-cols-[64px_1fr_1.4fr] gap-8 lg:gap-12 items-start">
          <span className="gradient-text landing-feature-num">{r.n}</span>
          <h3 className="landing-feature-title">
            <span className="gradient-text">{r.h}</span> {r.h2}
          </h3>
          <div>
            <p className="landing-feature-desc">{r.d}</p>
            <div className="flex gap-2 flex-wrap">
              {r.pills.map(p => <Pill key={p}>{p}</Pill>)}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

const FOUNDER_ROWS: Row[] = [
  { n: '01', h: 'Generate', h2: 'your go-to-market', d: 'Drop in your website or deck. Birdiva maps your market, builds the ICP, finds the accounts showing intent and writes the messaging.', pills: ['Market research', 'ICP portfolio', 'Target accounts', 'Messaging'] },
  { n: '02', h: 'Launch', h2: 'campaigns automatically', d: 'Your LinkedIn campaigns go live from the same plan, with sequencing and follow-ups already set. No SDR to hire, no tools to wire together.', pills: ['LinkedIn-native', 'Auto-sequencing', 'Follow-ups'] },
  { n: '03', h: 'Get', h2: 'your first leads', d: 'Replies land with you, tagged by intent. You spend your time on the conversations, not on building the pipeline.', pills: ['Reply routing', 'Intent tagging', 'Founder inbox'] },
]

const AGENCY_ROWS: Row[] = [
  { n: '01', h: 'Research', h2: 'before the first call', d: 'Run a generation on a prospect’s website or deck and get their market, ICP, target accounts and value props in minutes.', pills: ['Per-client GTM', 'Minutes, not weeks', 'Pitch-ready'] },
  { n: '02', h: 'Impress', h2: 'in the meeting', d: 'Show up with a go-to-market the client hasn’t seen yet. Use it to scope the engagement and win the contract.', pills: ['Shareable report', 'Clear scope', 'Higher win rate'] },
  { n: '03', h: 'Pay', h2: 'by generations', d: 'A subscription with a set number of GTM generations each month, sized to how many clients you pitch.', pills: ['Monthly subscription', 'N generations', 'Scales with your book'] },
]

const AGENCY_MODES = [
  {
    n: 'A',
    tag: 'GTM only',
    h: 'Win the client.',
    d: 'Use your generations to research prospects and pitch. Your team runs delivery its own way.',
    items: ['Researched GTM per prospect', 'Market, ICP, accounts and messaging', 'Bring it to the pitch'],
  },
  {
    n: 'B',
    tag: 'Full arsenal',
    h: 'Win the client, then run it.',
    d: 'Launch the client’s LinkedIn campaigns from the GTM you pitched, monitor them, and report results back.',
    items: ['Launch LinkedIn campaigns per client', 'Monitor every campaign in one place', 'Report results back to the client'],
  },
]
