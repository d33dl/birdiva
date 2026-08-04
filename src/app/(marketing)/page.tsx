import type { Metadata } from 'next'
import { HomeContent } from './home-content'

export const metadata: Metadata = {
  title: 'Birdiva — Sales Enablement Partner for Outbound GTM',
  description:
    'Birdiva takes B2B companies from pitch deck to scalable sales motion. AI-powered GTM engine + senior reps from Deel, Oracle, and Checklens. 20+ teams. 3x faster pipeline build. First meetings in 14 days.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Birdiva — From Pitch Deck to Scalable Sales Motion',
    description:
      'AI-powered GTM engine paired with senior reps. 20+ B2B teams running outbound on Birdiva. First qualified meetings in 14 days.',
    url: '/',
  },
}

function HomePageJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Birdiva — Sales Enablement Partner for Outbound GTM',
    description:
      'Birdiva takes B2B companies from pitch deck to scalable sales motion with AI-powered market research and senior sales reps.',
    url: 'https://birdiva.com',
    mainEntity: {
      '@type': 'Service',
      name: 'Birdiva Sales Enablement',
      provider: { '@type': 'Organization', name: 'Birdiva' },
      description:
        'End-to-end outbound GTM service: AI-built ICP and market research, account-based outreach, senior rep qualification, and deal closing.',
      areaServed: ['EU', 'US', 'LATAM'],
      serviceType: 'Sales Enablement',
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default function HomePage() {
  return (
    <>
      <HomePageJsonLd />
      <HomeContent />
    </>
  )
}
