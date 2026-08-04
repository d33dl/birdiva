import type { Metadata } from 'next'
import { ProductContent } from './product-content'

export const metadata: Metadata = {
  title: 'AI-Powered GTM Engine — Product',
  description:
    'Upload your pitch deck and let Birdiva\'s AI GTM engine handle market research, ICP definition, account-based research, content generation, and LinkedIn campaign launch — in one workflow.',
  alternates: { canonical: '/product' },
  openGraph: {
    title: 'Birdiva Product — AI-Powered GTM Engine',
    description:
      'From pitch deck to running campaign in one upload. AI-built market research, ICP portfolio, account scoring, personalized outreach, and LinkedIn launch.',
    url: '/product',
  },
}

function ProductJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Birdiva GTM Engine',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'AI-powered go-to-market engine that converts pitch decks into running outbound campaigns with market research, ICP definition, account-based research, and personalized outreach.',
    offers: {
      '@type': 'Offer',
      price: '400',
      priceCurrency: 'USD',
      description: 'Product-only tier starting at $400/mo',
    },
    provider: { '@type': 'Organization', name: 'Birdiva' },
    featureList: [
      'Complete market research',
      'High-intent market identification',
      'ICP portfolio generation',
      'Account-based research with intent signals',
      'Personalized content per lead',
      'LinkedIn campaign launch',
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default function ProductPage() {
  return (
    <>
      <ProductJsonLd />
      <ProductContent />
    </>
  )
}
