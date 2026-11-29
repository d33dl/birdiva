'use client'

import Link from 'next/link'
import { SectionEyebrow, FooterCTA } from '@/components/marketing/shared'
import { LiquidGradient } from '@/components/marketing/LiquidGradient'
import { ClientMarquee } from '@/components/ui/ClientMarquee'
import { DeckDropzone } from '@/components/onboarding/DeckDropzone'

export function HomeContent() {
  return (
    <>
      {/* Hero — liquid gradient */}
      <section className="landing-hero">
        <LiquidGradient scheme="purple" />

        <div className="landing-hero-inner landing-hero-inner--split">
          <div className="landing-hero-copy">
            <h1 className="landing-hero-title">
              From pitch deck to a scalable sales motion
            </h1>

            <p className="landing-hero-desc landing-hero-desc--no-mb">
              AI-powered research paired with senior reps. From pitch deck to repeatable pipeline in weeks, not quarters.
            </p>
          </div>

          <div id="start" className="landing-hero-form landing-anchor">
            <DeckDropzone />
          </div>
        </div>
      </section>

      {/* Client marquee */}
      <ClientMarquee />

      {/* Three Paths */}
      <section className="landing-section" style={{ padding: '100px 32px 120px', background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="Who we serve" right="03 paths" />
          <h2 className="landing-section-title landing-section-title--lg">
            Three kinds of teams. <span className="gradient-text">One way</span> to build a real outbound motion.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PATHS.map(p => (
              <div key={p.n} className="glass-card landing-path-card">
                <div className="landing-path-header">
                  <span className="landing-path-num">{p.n}</span>
                  <span className="landing-path-tag">{p.tag}</span>
                </div>
                <h3 className="landing-path-heading">{p.h}</h3>
                <p className="landing-path-desc">{p.d}</p>
                <ul className="landing-path-list">
                  {p.items.map(item => <li key={item}>{item}</li>)}
                </ul>
                <Link href={p.href} className="landing-path-link">
                  {p.cta} <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="landing-section landing-section--stats" style={{ background: '#fff' }}>
        <div className="landing-section-inner grid grid-cols-2 lg:grid-cols-4 gap-5 stagger-children">
          <GlassStatCard num="20+" label="B2B teams running outbound on Birdiva" />
          <GlassStatCard num="3x" label="Faster pipeline build vs. in-house attempts" />
          <GlassStatCard num="14d" label="From pitch deck to first qualified meetings" />
          <GlassStatCard num="0&rarr;1" label="We build the entire motion, not just the leads" />
        </div>
      </section>

      {/* Process */}
      <section className="landing-section landing-section--steps" style={{ background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="The motion" right="05 steps" />
          <h2 className="landing-section-title landing-section-title--lg" style={{ maxWidth: '20ch' }}>
            From your deck to a closed deal — in <span className="gradient-text">one continuous</span> motion.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 stagger-children">
            {STEPS.map(s => (
              <div key={s.n} className="glass-card landing-step">
                <span className="landing-step-num">
                  <span className="gradient-text">{s.n}</span>
                </span>
                <h3 className="landing-step-heading">{s.h}</h3>
                <p className="landing-step-desc">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterCTA title="Ready to stop guessing" highlight="and start building?" buttonLabel="Book a strategy call" href="/contact" />
    </>
  )
}

const PATHS = [
  {
    n: '01',
    tag: 'Founders, no sales team',
    h: 'GTM to first leads.',
    d: 'You built the product, not a sales team. We generate your go-to-market and launch the campaigns that bring in your first leads.',
    items: ['Website or deck → full GTM in minutes', 'LinkedIn campaigns launched automatically', 'First replies routed straight to you'],
    href: '/solutions#founders',
    cta: 'See how it works',
  },
  {
    n: '02',
    tag: 'Stuck-on-outbound',
    h: 'Have a team — outbound isn’t clicking.',
    d: 'Reps hired, pipeline unpredictable. We rebuild the engine so it actually replicates.',
    items: ['Diagnose what’s blocking replicable pipeline', 'Rebuild ICP, messaging, and targeting from data', 'Hand back a framework the team runs on autopilot'],
    href: '/service',
    cta: 'How we rebuild it',
  },
  {
    n: '03',
    tag: 'Sales agencies',
    h: 'Walk into every pitch with the GTM done.',
    d: 'Generate a researched go-to-market for each prospect before the first meeting. Run their campaigns too, if you want the whole arsenal.',
    items: ['A pitch-ready GTM for every client', 'Subscription billed by generations', 'Optional: launch, monitor, and report on campaigns'],
    href: '/solutions#agencies',
    cta: 'Birdiva for agencies',
  },
]

const STEPS = [
  { n: '01', h: 'Upload your deck', d: 'AI extracts the signal worth selling.' },
  { n: '02', h: 'ICP & research', d: 'Markets, segments, and value props mapped.' },
  { n: '03', h: 'Account targeting', d: 'In-market accounts surfaced automatically.' },
  { n: '04', h: 'Personalized outreach', d: 'Context-aware messaging at scale.' },
  { n: '05', h: 'Senior reps close', d: 'Qualify, discover, and close for you.' },
]

function GlassStatCard({ num, label }: { num: string; label: string }) {
  return (
    <div className="glass-card landing-stat">
      <span className="gradient-text landing-stat-num" dangerouslySetInnerHTML={{ __html: num }} />
      <span className="landing-stat-label">{label}</span>
    </div>
  )
}
