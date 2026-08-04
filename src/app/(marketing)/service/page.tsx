import type { Metadata } from 'next'
import { ServiceContent } from './service-content'

export const metadata: Metadata = {
  title: 'Sales Service — Senior Reps & End-to-End Process',
  description:
    'Birdiva pairs AI-powered lead generation with senior sales reps from Deel, Oracle, and Checklens. Choose lead-gen-only or a full end-to-end sales build from zero to closed deal.',
  alternates: { canonical: '/service' },
  openGraph: {
    title: 'Birdiva Service — Senior Reps, Real Process, Closed Deals',
    description:
      'Lead generation run by reps who\'ve actually sold at Deel, Oracle, and Checklens. Or a complete commercial build from zero to closed deal.',
    url: '/service',
  },
}

function ServiceJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Birdiva Sales Service',
    provider: { '@type': 'Organization', name: 'Birdiva' },
    description:
      'Sales enablement service offering AI-powered lead generation with senior rep qualification, or end-to-end sales process build including hiring, process design, and deal closing.',
    serviceType: 'Sales Enablement',
    areaServed: ['EU', 'US', 'LATAM'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Service Tiers',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Lead Generation',
          description: 'AI-sourced outreach, live phone qualification, and booked meetings on your calendar.',
        },
        {
          '@type': 'Offer',
          name: 'End-to-End Sales Process',
          description: 'Full sales process build from zero, team hiring, and senior closers on commission.',
        },
      ],
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default function ServicePage() {
  return (
    <>
      <ServiceJsonLd />
      <ServiceContent />
    </>
  )
}
