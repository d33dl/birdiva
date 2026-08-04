'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { LiquidGradient } from '@/components/marketing/LiquidGradient'

const STAGE_OPTIONS = [
  { value: '', label: 'Select...' },
  { value: 'pre-revenue', label: 'Pre-revenue / pre-seed' },
  { value: 'founder-led', label: 'Founder-led, no team yet' },
  { value: 'first-hires', label: 'First sales hires made' },
  { value: 'scaling', label: 'In-house team, scaling' },
  { value: 'enterprise', label: 'Enterprise / high-ACV' },
]

export function ContactContent() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formStage, setFormStage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleFormSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    const form = e.target as HTMLFormElement
    const formData = new FormData(form)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          company: formData.get('company'),
          stage: formData.get('stage'),
          message: formData.get('message'),
        }),
      })

      if (!res.ok) throw new Error('Failed to send')
      setFormSubmitted(true)
    } catch {
      setError('Something went wrong. Please email vugar@birdiva.com directly.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <section className="landing-hero">
        <LiquidGradient scheme="indigo" />
        <div className="landing-hero-inner">
          <h1 className="landing-hero-title">
            Tell us where you are. We&apos;ll show where this goes
          </h1>
          <p className="landing-hero-desc landing-hero-desc--no-mb">
            A senior strategist (not a chatbot, not a BDR) reads every form. You&apos;ll hear back within one business day with a tailored next step.
          </p>
        </div>
      </section>

      <section className="landing-section" style={{ padding: '40px 32px 120px', background: '#fff' }}>
        <div className="landing-section-inner grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16">
          {/* Info */}
          <div>
            <ContactBlock title="What happens next">
              <p>1. A strategist reviews your context within 24 hours.</p>
              <p>2. We send back a tailored recommendation — tier, motion, timing.</p>
              <p>3. If it&apos;s a fit, we book a 30-minute working call to scope it together.</p>
            </ContactBlock>
            <ContactBlock title="Where we work">
              <p>Remote, with senior reps across EU, US, and LATAM. Most clients work with us in their local timezone.</p>
            </ContactBlock>
            <ContactBlock title="Direct line" noBorder>
              <p>vugar@birdiva.com</p>
              <p style={{ fontFamily: 'var(--font-geist-mono)', fontSize: 13 }}>For founders who&apos;d rather email than fill forms.</p>
            </ContactBlock>
          </div>

          {/* Form — dark glass */}
          <div className="mesh-dark noise-overlay landing-contact-form">
            <div className="glow-orb glow-orb-brand" style={{ width: 350, height: 350, top: -120, right: -100 }} />
            <h2 className="landing-contact-form-title">Start the conversation.</h2>
            <p className="landing-contact-form-desc">Fill what you can — we&apos;ll figure out the rest together.</p>

            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-4" style={{ position: 'relative', zIndex: 2 }}>
                <FormField label="Your name"><input name="name" type="text" required className="landing-form-input" placeholder="Jane Doe" /></FormField>
                <FormField label="Work email"><input name="email" type="email" required className="landing-form-input" placeholder="jane@company.com" /></FormField>
                <FormField label="Company"><input name="company" type="text" required className="landing-form-input" placeholder="Company name" /></FormField>
                <FormField label="Stage">
                  <select name="stage" required value={formStage} onChange={e => setFormStage(e.target.value)} className="landing-form-input">
                    {STAGE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </FormField>
                <FormField label="What are you trying to build?">
                  <textarea name="message" className="landing-form-input" rows={4} placeholder="One paragraph on where you are and what you'd like to fix." />
                </FormField>
                {error && <p style={{ color: '#ff6f9a', fontSize: 14 }}>{error}</p>}
                <Button variant="primary" className="w-full mt-2" loading={submitting} disabled={submitting}>
                  Submit
                </Button>
              </form>
            ) : (
              <div className="glass-card-dark landing-contact-form-success">
                <h3 style={{ fontFamily: 'var(--font-commissioner)', fontSize: 22, marginBottom: 8 }}>Thanks — we&apos;ve got it.</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)' }}>A strategist will be in touch within one business day.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function ContactBlock({ title, children, noBorder }: { title: string; children: ReactNode; noBorder?: boolean }) {
  return (
    <div className={noBorder ? 'landing-contact-block landing-contact-block--last' : 'landing-contact-block'}>
      <h3 className="landing-contact-block-title">{title}</h3>
      <div className="landing-contact-block-body">{children}</div>
    </div>
  )
}

function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="landing-form-label">{label}</label>
      {children}
    </div>
  )
}
