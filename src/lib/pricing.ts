/**
 * Single source of truth for plans. The marketing pricing page and the checkout
 * both read from here so they cannot drift apart.
 */

export interface Plan {
    id: string
    /** Short positioning label used on the marketing page. */
    tag: string
    name: string
    /** One-line summary used at checkout. */
    tagline: string
    /** Commercial detail shown on the marketing pricing page. */
    extra: string
    price: string
    per: string
    features: string[]
    /** Marketing call to action. */
    cta: string
    featured?: boolean
    /** Offered as a self-serve purchase in the onboarding checkout. */
    selfServe?: boolean
}

export const PLANS: Plan[] = [
    {
        id: 'product',
        tag: 'Self-serve',
        name: 'Product only',
        tagline: 'Self-serve. You run the outreach.',
        extra: '+ $150 per booked lead. AI engine, you run outreach.',
        price: '$400',
        per: '/mo',
        features: [
            'Your full GTM report, unlocked',
            'Unlimited ICP & account research',
            'Personalised message generation',
            'LinkedIn campaign launcher',
            'You handle the conversations',
        ],
        cta: 'Get started',
        selfServe: true,
    },
    {
        id: 'starter',
        tag: 'Founder-led',
        name: 'Starter',
        tagline: 'A strategist and reps run it with you.',
        extra: 'Retainer + $200–500 per booked lead. SMB & mid-market focus.',
        price: '$1,900',
        per: '/mo',
        features: [
            'Everything in Product only',
            'Dedicated GTM strategist',
            'Reps run outreach for you',
            'SMB & mid-market lead targeting',
            'Weekly campaign optimisation',
        ],
        cta: 'Get started',
        selfServe: true,
    },
    {
        id: 'scale',
        tag: 'Most popular',
        name: 'Scale',
        tagline: 'Senior reps run discovery and qualify.',
        extra: 'Retainer + $200–700 per booked lead. Includes phone pre-qualification.',
        price: '$2,500',
        per: '/mo',
        features: [
            'Everything in Starter',
            'Phone-based lead pre-qualification',
            'Senior reps run discovery calls',
            'Mid-market + enterprise targeting',
            'Bi-weekly strategy reviews',
        ],
        cta: 'Choose Scale',
        featured: true,
        selfServe: true,
    },
    {
        id: 'enterprise',
        tag: 'High-ACV',
        name: 'Enterprise',
        tagline: 'Account-based research at depth.',
        extra: 'Retainer + $400–1,000 per booked lead. High-ACV enterprise targets.',
        price: '$3,500',
        per: '/mo',
        features: [
            'Everything in Scale',
            'Enterprise-only lead targeting',
            'Account-based research at depth',
            'Multi-stakeholder choreography',
            'Dedicated senior strategist',
        ],
        cta: 'Talk to enterprise',
    },
    {
        id: 'closer',
        tag: 'End-to-end',
        name: 'Closer',
        tagline: 'We build the sales process end to end.',
        extra: 'Custom retainer + 3–10% commission on closed deals.',
        price: 'Talk to sales',
        per: '',
        features: [
            'Everything in Enterprise',
            'Sales process built 0 → closed deal',
            'Senior reps close on commission',
            'Hire & onboard your sales team',
            'Full GTM operating system',
        ],
        cta: 'Book a strategy call',
    },
]

/** Plans a user can buy without talking to sales. */
export const SELF_SERVE_PLANS = PLANS.filter((p) => p.selfServe)
