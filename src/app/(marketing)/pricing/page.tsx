import type { Metadata } from 'next'
import { PricingContent } from './pricing-content'

export const metadata: Metadata = {
  title: 'Pricing — From $400/mo Product-Only to Full Sales Build',
  description:
    'Birdiva pricing: 5 tiers from $400/mo self-serve AI GTM engine to custom retainer + commission for end-to-end sales builds. Every tier includes the AI engine. Choose how much of the motion we run.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'Birdiva Pricing — Pick the Tier That Matches Your Motion',
    description:
      'From $400/mo product-only to enterprise and full end-to-end sales builds. AI GTM engine included in every tier.',
    url: '/pricing',
  },
}

function PricingJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Birdiva Pricing',
    description: 'Pricing tiers for Birdiva sales enablement service.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Product Only',
          price: '400',
          priceCurrency: 'USD',
          description: 'AI GTM engine access + $150 per booked lead. You run outreach.',
        },
        {
          '@type': 'Offer',
          name: 'Starter',
          price: '1900',
          priceCurrency: 'USD',
          description: 'Retainer + $200–500 per booked lead. Dedicated strategist, reps run outreach.',
        },
        {
          '@type': 'Offer',
          name: 'Scale',
          price: '2500',
          priceCurrency: 'USD',
          description: 'Retainer + $200–700 per booked lead. Phone pre-qualification, senior discovery calls.',
        },
        {
          '@type': 'Offer',
          name: 'Enterprise',
          price: '3500',
          priceCurrency: 'USD',
          description: 'Retainer + $400–1,000 per booked lead. High-ACV enterprise targets.',
        },
        {
          '@type': 'Offer',
          name: 'Closer',
          description: 'Custom retainer + 3–10% commission. Full end-to-end sales build.',
        },
      ],
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default function PricingPage() {
  return (
    <>
      <PricingJsonLd />
      <PricingContent />
    </>
  )
}
