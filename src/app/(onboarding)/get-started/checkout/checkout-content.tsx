'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { Input } from '@/components/ui/Input'
import { Radio } from '@/components/ui/Radio'
import { useOnboarding } from '@/lib/onboarding/store'
import { useFlowGuard } from '@/lib/onboarding/useFlowGuard'
import { track } from '@/lib/analytics'
import { SELF_SERVE_PLANS } from '@/lib/pricing'
import { companyNameFrom } from '@/lib/mock-data/onboarding'

/**
 * Mock Stripe-style checkout. No payment is taken and no Stripe SDK is loaded —
 * choosing a plan and confirming unlocks the report in session state.
 */
export function CheckoutContent() {
    const ready = useFlowGuard(['source', 'user', 'generated'])
    const router = useRouter()
    const source = useOnboarding((s) => s.source)
    const user = useOnboarding((s) => s.user)
    const unlock = useOnboarding((s) => s.unlock)
    const unlocked = useOnboarding((s) => s.unlocked)

    const [planId, setPlanId] = useState('scale')
    const [paying, setPaying] = useState(false)

    // An existing subscriber must not be able to pay twice.
    useEffect(() => {
        if (ready && unlocked) router.replace('/get-started/preview')
    }, [ready, unlocked, router])

    useEffect(() => {
        if (ready && !unlocked) track('checkout_opened')
    }, [ready, unlocked])

    if (!ready || unlocked) return null

    const plan = SELF_SERVE_PLANS.find((p) => p.id === planId) ?? SELF_SERVE_PLANS[0]
    const company = companyNameFrom(source)

    function handlePay() {
        // Guard against a double submit racing the redirect.
        if (paying || unlocked) return
        setPaying(true)
        track('checkout_completed', { plan: plan.id })
        // Stand-in for the Stripe redirect + webhook round trip.
        window.setTimeout(() => {
            unlock(plan.id)
            router.replace('/get-started/preview')
        }, 1200)
    }

    return (
        <div className="checkout">
            {/* ── Order summary ── */}
            <aside className="checkout-summary">
                <div className="checkout-summary-inner">
                    <div className="checkout-back">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.push('/get-started/preview')}
                        >
                            <Icon name="arrow_back" size={18} />
                            Back to your report
                        </Button>
                    </div>

                    <span className="checkout-eyebrow">Subscribe to Birdiva</span>
                    <div className="checkout-amount">
                        {plan.price}
                        <span className="checkout-per">{plan.per}</span>
                    </div>

                    <Card tone="muted" padding="sm" gap={10} className="checkout-lines">
                        <div className="checkout-line">
                            <span className="checkout-line-label">
                                {plan.name}
                                <span className="checkout-line-sub">Billed monthly · cancel anytime</span>
                            </span>
                            <span className="checkout-line-value">{plan.price}</span>
                        </div>
                        <div className="checkout-line">
                            <span className="checkout-line-label">
                                {company} GTM report
                                <span className="checkout-line-sub">All 10 sections unlocked</span>
                            </span>
                            <span className="checkout-line-value checkout-line-value--free">Included</span>
                        </div>
                        <div className="checkout-line checkout-line--total">
                            <span>Due today</span>
                            <span>{plan.price}</span>
                        </div>
                    </Card>

                    <p className="checkout-fineprint">
                        <Icon name="lock" size={14} />
                        <span>Mock checkout — no card is charged.</span>
                    </p>
                </div>
            </aside>

            {/* ── Plan + payment ── */}
            <main className="checkout-main">
                <h1 className="checkout-title">Choose your package</h1>
                <p className="checkout-subtitle">
                    Every plan unlocks the full {company} report. Pick how much of the outreach you want us to run.
                </p>

                <div className="checkout-plans">
                    {SELF_SERVE_PLANS.map((p) => (
                        <Card
                            key={p.id}
                            padding="md"
                            gap={8}
                            className={`checkout-plan${planId === p.id ? ' checkout-plan--selected' : ''}`}
                            onClick={() => {
                                setPlanId(p.id)
                                track('plan_selected', { plan: p.id })
                            }}
                        >
                            <div className="checkout-plan-head">
                                <Radio
                                    name="plan"
                                    checked={planId === p.id}
                                    onChange={() => setPlanId(p.id)}
                                    aria-label={`${p.name}, ${p.price}${p.per}`}
                                />
                                <span className="checkout-plan-name">{p.name}</span>
                                {p.featured && <span className="checkout-plan-badge">Most popular</span>}
                                <span className="checkout-plan-price">
                                    {p.price}
                                    <span className="checkout-per">{p.per}</span>
                                </span>
                            </div>
                            <p className="checkout-plan-tagline">{p.tagline}</p>
                            <ul className="checkout-plan-features">
                                {p.features.map((f) => (
                                    <li key={f}>
                                        <Icon name="check_circle" size={16} />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>

                <Card padding="lg" gap={16} className="checkout-payment">
                    <h2 className="checkout-section-title">Payment details</h2>

                    <Input
                        label="Email"
                        inputSize="md"
                        value={user?.email ?? ''}
                        readOnly
                        aria-label="Email"
                    />
                    <Input
                        label="Card number"
                        inputSize="md"
                        value="4242 4242 4242 4242"
                        readOnly
                        aria-label="Card number"
                        leadingIcon={<Icon name="credit_card" size={20} />}
                    />
                    <div className="checkout-card-row">
                        <Input label="Expiry" inputSize="md" value="12 / 34" readOnly aria-label="Expiry" />
                        <Input label="CVC" inputSize="md" value="123" readOnly aria-label="CVC" />
                    </div>

                    <Button variant="primary" loading={paying} onClick={handlePay}>
                        {paying ? 'Processing…' : `Pay ${plan.price} and unlock`}
                    </Button>

                    <p className="checkout-fineprint checkout-fineprint--center">
                        <Icon name="lock" size={14} />
                        <span>Test mode. No real payment is processed.</span>
                    </p>
                </Card>
            </main>
        </div>
    )
}
