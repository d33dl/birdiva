'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { SectionEyebrow, FooterCTA } from '@/components/marketing/shared'
import { LiquidGradient } from '@/components/marketing/LiquidGradient'

export function ServiceContent() {
  return (
    <>
      <section className="landing-hero">
        <LiquidGradient scheme="green" />
        <div className="landing-hero-inner">
          <h1 className="landing-hero-title">
            Senior reps. Real process. Closed deals
          </h1>
          <p className="landing-hero-desc">
            The product handles volume. Our people handle the moments that matter.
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

      {/* Block 1 — Lead Generation */}
      <section className="landing-section" style={{ padding: '80px 32px 100px', background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="Service 01" right="Lead generation" />
          <h2 className="landing-section-title landing-section-title--md">
            Lead generation, run by people who&apos;ve <span className="gradient-text">actually</span> sold.
          </h2>
          <img
            src="/leadgen-workflow.png"
            alt="Lead generation workflow showing contacts with ICP match scores and scheduled demos"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger-children">
            <TimelineCard icon="campaign" heading="AI-sourced outreach" desc="Accounts identified, messaging built, LinkedIn motion launched." />
            <TimelineCard icon="phone_in_talk" heading="Live phone qualification" desc="Reps call, run discovery, and filter on pain, timing, and budget." />
            <TimelineCard icon="event_available" heading="Booked on your calendar" desc="You meet a buyer who&apos;s been qualified by someone who knows." />
          </div>
        </div>
      </section>

      {/* Block 2 — End-to-End Sales Process */}
      <section className="landing-section" style={{ padding: '100px 32px', background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="Service 02" right="End-to-end sales" />
          <h2 className="landing-section-title landing-section-title--md">
            The whole motion, built <span className="gradient-text">from zero</span> to closed.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger-children">
            <TimelineCard icon="architecture" heading="Build your sales process" desc="Scripts, frameworks, templates — the full operating system." />
            <TimelineCard icon="group_add" heading="Hire and onboard the team" desc="Org chart, JDs, screening, onboarding. People to run it." />
            <TimelineCard icon="handshake" heading="Close deals for commission" desc="Senior closers run the deal cycle end-to-end." />
          </div>
        </div>
      </section>

      <FooterCTA title="Pick the lane." highlight="We'll meet you where you are." buttonLabel="Talk to a strategist" href="/contact" />
    </>
  )
}

function TimelineCard({ num, icon, heading, desc }: { num?: string; icon?: string; heading: string; desc: string }) {
  return (
    <div className="glass-card landing-timeline">
      {icon ? (
        <span className="gradient-text landing-timeline-icon">
          <Icon name={icon} size={40} filled={false} />
        </span>
      ) : (
        <span className="gradient-text landing-timeline-num">{num}</span>
      )}
      <h4 className="landing-timeline-heading">{heading}</h4>
      <p className="landing-timeline-desc">{desc}</p>
    </div>
  )
}
