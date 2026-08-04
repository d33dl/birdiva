'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { FooterCTA } from '@/components/marketing/shared'
import { LiquidGradient } from '@/components/marketing/LiquidGradient'

const TIERS = [
  {
    tag: 'Self-serve', name: 'Product only', price: '$400', per: '/mo',
    extra: '+ $150 per booked lead. AI engine, you run outreach.',
    featured: false,
    features: ['Full AI GTM engine access', 'Unlimited ICP & account research', 'Personalized message generation', 'LinkedIn campaign launcher', 'You handle the conversations'],
    cta: 'Get started',
  },
  {
    tag: 'Founder-led', name: 'Starter', price: '$1,900', per: '/mo',
    extra: 'Retainer + $200–500 per booked lead. SMB & mid-market focus.',
    featured: false,
    features: ['Everything in Product Only', 'Dedicated GTM strategist', 'Reps run outreach for you', 'SMB & mid-market lead targeting', 'Weekly campaign optimization', 'Pipeline reporting & coaching'],
    cta: 'Get started',
  },
  {
    tag: 'Most popular', name: 'Scale', price: '$2,500', per: '/mo',
    extra: 'Retainer + $200–700 per booked lead. Includes phone pre-qualification.',
    featured: true,
    features: ['Everything in Starter', 'Phone-based lead pre-qualification', 'Senior reps run discovery calls', 'Mid-market + enterprise targeting', 'Multi-channel sequencing', 'Sales playbook refinement', 'Bi-weekly strategy reviews'],
    cta: 'Choose Scale',
  },
  {
    tag: 'High-ACV', name: 'Enterprise', price: '$3,500', per: '/mo',
    extra: 'Retainer + $400–1,000 per booked lead. High-ACV enterprise targets.',
    featured: false,
    features: ['Everything in Scale', 'Enterprise-only lead targeting', 'Account-based research at depth', 'Multi-stakeholder choreography', 'Custom messaging per role', 'Dedicated senior strategist', 'Quarterly business reviews'],
    cta: 'Talk to enterprise',
  },
  {
    tag: 'End-to-end', name: 'Closer', price: 'Talk to sales', per: '',
    extra: 'Custom retainer + 3–10% commission on closed deals.',
    featured: false,
    features: ['Everything in Enterprise', 'Sales process built 0 → closed deal', 'Senior reps close on commission', 'Hire & onboard your sales team', 'Full GTM operating system', 'Custom commercial playbooks', 'Co-pilot until you scale solo'],
    cta: 'Book a strategy call',
  },
]

export function PricingContent() {
  return (
    <>
      <section className="landing-hero">
        <LiquidGradient scheme="amber" />
        <div className="landing-hero-inner">
          <h1 className="landing-hero-title">
            Pick the tier that matches your motion
          </h1>
          <p className="landing-hero-desc landing-hero-desc--no-mb">
            Every tier includes the AI GTM engine. What changes is how much of the sales motion we run for you.
          </p>
        </div>
      </section>

      <section className="landing-section" style={{ padding: '24px 32px 80px', background: '#fff', overflow: 'visible' }}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5 stagger-children" style={{ position: 'relative', zIndex: 2 }}>
          {TIERS.map(t => (
            <div
              key={t.name}
              className={`flex flex-col ${t.featured ? 'pricing-featured' : 'glass-card'}`}
              style={{
                background: t.featured ? 'var(--color-dark)' : undefined,
                color: t.featured ? '#fff' : 'var(--color-text-primary)',
                borderRadius: 14,
                padding: '32px 24px',
                position: 'relative',
                zIndex: t.featured ? 1 : 0,
                ...(t.featured ? { border: 'none', boxShadow: '0 8px 40px rgba(123,97,255,0.25), 0 24px 60px rgba(0,0,0,0.15)' } : {}),
              }}
            >
              <span className={t.featured ? 'landing-pricing-tag landing-pricing-tag--featured' : 'landing-pricing-tag'}>{t.tag}</span>
              <h3 className="landing-pricing-name">{t.name}</h3>
              <div className="landing-pricing-amount" style={{ fontSize: t.price.startsWith('$') ? 34 : 18 }}>
                {t.price}
                <span className="landing-pricing-per" style={{ color: t.featured ? 'rgba(255,255,255,0.45)' : 'var(--color-text-placeholder)' }}>{t.per}</span>
              </div>
              <p className="landing-pricing-extra" style={{ color: t.featured ? 'rgba(255,255,255,0.55)' : 'var(--color-text-placeholder)', borderBottom: `1px solid ${t.featured ? 'rgba(255,255,255,0.1)' : 'rgba(123,97,255,0.08)'}` }}>{t.extra}</p>
              <ul className="list-none flex-1 mb-5">
                {t.features.map(f => (
                  <li key={f} className="landing-pricing-feature" style={{ borderTop: `1px solid ${t.featured ? 'rgba(255,255,255,0.06)' : 'rgba(123,97,255,0.06)'}`, color: t.featured ? 'rgba(255,255,255,0.85)' : undefined }}>
                    <Icon name="check" size={16} className="shrink-0 mt-px" filled={false} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact">
                <Button variant={t.featured ? 'inverted' : 'secondary'} size="sm" className="w-full">{t.cta}</Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-[800px] mx-auto text-center mb-16 px-8">
        <p style={{ fontFamily: 'var(--font-commissioner)', fontSize: 16, color: 'var(--color-text-placeholder)', lineHeight: 1.6 }}>
          Lead pricing reflects the segment we recommend for each tier. SMB &amp; mid-market for founder-led, mid-market + enterprise mix for scaling teams, and high-ACV enterprise for the top tiers. Not sure where you fit? Talk to us — we&apos;ll tell you honestly.
        </p>
      </div>

      <FooterCTA title="Still figuring out" highlight="which tier fits?" buttonLabel="Get a recommendation" href="/contact" />
    </>
  )
}
