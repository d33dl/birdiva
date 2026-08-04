'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { StatCard } from '@/components/ui/StatCard'
import { SectionEyebrow, FooterCTA } from '@/components/marketing/shared'
import { LiquidGradient } from '@/components/marketing/LiquidGradient'

export function HomeContent() {
  return (
    <>
      {/* Hero — liquid gradient */}
      <section className="landing-hero">
        <LiquidGradient scheme="purple" />

        <div className="landing-hero-inner">
          <h1 className="landing-hero-title">
            From pitch deck to a scalable sales motion
          </h1>

          <p className="landing-hero-desc">
            AI-powered research paired with senior reps. From pitch deck to repeatable pipeline in weeks, not quarters.
          </p>
          <div className="landing-hero-actions">
            <Link href="/contact">
              <Button variant="primary">Book a strategy call &rarr;</Button>
            </Link>
            <Link href="/product">
              <Button variant="secondary">See the product</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Client marquee */}
      <div className="landing-marquee-track">
        <div className="animate-landing-marquee flex gap-12 items-center" style={{ width: 'max-content', whiteSpace: 'nowrap' as const }}>
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <span key={`${c.name}-${i}`} className="landing-marquee-item">
              {c.logo ? <img src={c.logo} alt={c.name} className="landing-marquee-logo" /> : c.name}
            </span>
          ))}
        </div>
      </div>

      {/* Two Paths */}
      <section className="landing-section" style={{ padding: '100px 32px 120px', background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="Who we serve" right="02 paths" />
          <h2 className="landing-section-title landing-section-title--lg">
            Two kinds of teams. <span className="gradient-text">One way</span> to build a real outbound motion.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card landing-path-card">
              <div className="landing-path-header">
                <span className="landing-path-num">01</span>
                <span className="landing-path-tag">Founder-led &rarr; GTM</span>
              </div>
              <h3 className="landing-path-heading">First time building outbound.</h3>
              <p className="landing-path-desc">You&apos;ve been closing on conviction alone. We turn that into a repeatable motion your team can run.</p>
              <ul className="landing-path-list">
                <li>Deck &rarr; ICP &rarr; playbook in weeks</li>
                <li>First outbound channel validated</li>
                <li>A process your hires can follow from day one</li>
              </ul>
            </div>
            <div className="glass-card landing-path-card">
              <div className="landing-path-header">
                <span className="landing-path-num">02</span>
                <span className="landing-path-tag">Stuck-on-outbound</span>
              </div>
              <h3 className="landing-path-heading">Have a team — outbound isn&apos;t clicking.</h3>
              <p className="landing-path-desc">Reps hired, pipeline unpredictable. We rebuild the engine so it actually replicates.</p>
              <ul className="landing-path-list">
                <li>Diagnose what&apos;s blocking replicable pipeline</li>
                <li>Rebuild ICP, messaging, and targeting from data</li>
                <li>Hand back a framework the team runs on autopilot</li>
              </ul>
            </div>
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

const CLIENTS: { name: string; logo?: string }[] = [
  { name: 'Nebius EU', logo: '/clientlogos/nebiuseu@2x.png' },
  { name: 'Nebius US', logo: '/clientlogos/nebiusus@2x.png' },
  { name: 'Nebius LATAM', logo: '/clientlogos/nebiuslatam@2x.png' },
  { name: 'ABBYY', logo: '/clientlogos/abby@2x.png' },
  { name: 'Parallel Dots', logo: '/clientlogos/parallel dots@2x.png' },
  { name: 'Neurolabs', logo: '/clientlogos/neurolabs@2x.png' },
  { name: 'Vispera', logo: '/clientlogos/vispera@2x.png' },
  { name: 'Shelvz', logo: '/clientlogos/shelvz@2x.png' },
  { name: 'Mediatech', logo: '/clientlogos/mediatech@2x.png' },
  { name: 'MCC Soft', logo: '/clientlogos/mccsoft@2x.png' },
  { name: 'IDT', logo: '/clientlogos/idt@2x.png' },
  { name: 'Sibers', logo: '/clientlogos/sibers@2x.png' },
  { name: 'Palex Group', logo: '/clientlogos/palex@2x.png' },
  { name: 'BridgeApp', logo: '/clientlogos/bridgeapp@2x.png' },
  { name: 'Orfi', logo: '/clientlogos/orfi@2x.png' },
  { name: 'Aenix', logo: '/clientlogos/aenix@2x.png' },
  { name: 'Palark', logo: '/clientlogos/palark@2x.png' },
  { name: 'PTV', logo: '/clientlogos/ptv@2x.png' },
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
