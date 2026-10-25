'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { SectionEyebrow, FooterCTA } from '@/components/marketing/shared'
import { LiquidGradient } from '@/components/marketing/LiquidGradient'

const CLIENTS: { name: string; logo?: string }[] = [
  { name: 'Nebius EU', logo: '/clientlogos/nebiuseu@2x.png' },
  { name: 'Nebius US', logo: '/clientlogos/nebiusus@2x.png' },
  { name: 'Nebius LATAM', logo: '/clientlogos/nebiuslatam@2x.png' },
  { name: 'ABBYY', logo: '/clientlogos/abby@2x.png' },
  { name: 'Parallel Dots', logo: '/clientlogos/parallel-dots@2x.png' },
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

export function ClientsContent() {
  return (
    <>
      <section className="landing-hero">
        <LiquidGradient scheme="rose" />
        <div className="landing-hero-inner">
          <h1 className="landing-hero-title">
            Built for teams that can&apos;t afford to guess
          </h1>
          <p className="landing-hero-desc">
            From hyperscalers to specialist software vendors — they all wanted a real motion, not a list of names.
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

      {/* Logo Wall */}
      <section className="landing-section" style={{ padding: '60px 32px', background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="Trusted by" right="20+ teams" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px landing-logo-grid">
            {CLIENTS.map(c => (
              <div
                key={c.name}
                className="landing-logo-cell transition-all cursor-default"
              >
                {c.logo ? <img src={c.logo} alt={c.name} className="landing-logo-img" /> : <span className="landing-logo-name">{c.name}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="landing-section" style={{ padding: '100px 32px', background: '#fff' }}>
        <div className="landing-section-inner">
          <SectionEyebrow left="In their words" right="04 voices" />
          <h2 className="landing-section-title landing-section-title--xl">
            In their <span className="gradient-text">words</span>.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
            <TestimonialCard quote="We'd spent two years trying to build outbound in-house. Birdiva had us in qualified meetings within three weeks — and the playbook was something our own team could actually run." name="VP Growth" role="Nebius EU" logo="/clientlogos/nebiuseu@2x.png" />
            <TestimonialCard quote="What sets them apart is the seniority of the reps. They run a discovery that holds up under scrutiny — by the time the meeting reaches our AEs, the prospect is already in the funnel for real reasons." name="Head of Sales" role="ABBYY" logo="/clientlogos/abby@2x.png" />
            <TestimonialCard quote="We came in with a deck and walked out with an ICP, a campaign, and a working pipeline. The AI did in days what would have taken our team a quarter." name="Founder" role="Parallel Dots" logo="/clientlogos/parallel-dots@2x.png" />
            <TestimonialCard quote="Birdiva understood our enterprise motion. They didn't just send leads — they helped us redesign the entire sales process around how the buyers we wanted actually buy." name="CRO" role="Neurolabs" logo="/clientlogos/neurolabs@2x.png" />
          </div>
        </div>
      </section>

      <FooterCTA title="Want to be the next" highlight="case study?" buttonLabel="Start the conversation" href="/contact" />
    </>
  )
}

function TestimonialCard({ quote, name, role, logo }: { quote: string; name: string; role: string; logo: string }) {
  return (
    <article className="glass-card landing-testimonial">
      <span className="gradient-text landing-testimonial-quote-mark">&ldquo;</span>
      <p className="landing-testimonial-text">{quote}</p>
      <div className="landing-testimonial-meta">
        <img src={logo} alt={role} className="landing-testimonial-logo" />
        <div>
          <div className="landing-testimonial-name">{name}</div>
          <div className="landing-testimonial-role">{role}</div>
        </div>
      </div>
    </article>
  )
}
