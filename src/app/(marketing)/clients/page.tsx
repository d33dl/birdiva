import type { Metadata } from 'next'
import { ClientsContent } from './clients-content'

export const metadata: Metadata = {
  title: 'Clients — 20+ B2B Teams Running Outbound on Birdiva',
  description:
    'From hyperscalers like Nebius to specialist vendors like ABBYY, Parallel Dots, and Neurolabs — see who runs outbound on Birdiva and what they say about it.',
  alternates: { canonical: '/clients' },
  openGraph: {
    title: 'Birdiva Clients — Trusted by 20+ B2B Teams',
    description:
      'Nebius, ABBYY, Parallel Dots, Neurolabs and more. See testimonials from teams that built real pipeline with Birdiva.',
    url: '/clients',
  },
}

function ClientsJsonLd() {
  const reviews = [
    {
      '@type': 'Review',
      reviewBody:
        "We'd spent two years trying to build outbound in-house. Birdiva had us in qualified meetings within three weeks — and the playbook was something our own team could actually run.",
      author: { '@type': 'Person', name: 'VP Growth' },
      publisher: { '@type': 'Organization', name: 'Nebius EU' },
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
    {
      '@type': 'Review',
      reviewBody:
        'What sets them apart is the seniority of the reps. They run a discovery that holds up under scrutiny — by the time the meeting reaches our AEs, the prospect is already in the funnel for real reasons.',
      author: { '@type': 'Person', name: 'Head of Sales' },
      publisher: { '@type': 'Organization', name: 'ABBYY' },
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
    {
      '@type': 'Review',
      reviewBody:
        'We came in with a deck and walked out with an ICP, a campaign, and a working pipeline. The AI did in days what would have taken our team a quarter.',
      author: { '@type': 'Person', name: 'Founder' },
      publisher: { '@type': 'Organization', name: 'Parallel Dots' },
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
    {
      '@type': 'Review',
      reviewBody:
        "Birdiva understood our enterprise motion. They didn't just send leads — they helped us redesign the entire sales process around how the buyers we wanted actually buy.",
      author: { '@type': 'Person', name: 'CRO' },
      publisher: { '@type': 'Organization', name: 'Neurolabs' },
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5 },
    },
  ]

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Birdiva Clients & Testimonials',
    description: 'Testimonials from 20+ B2B teams running outbound with Birdiva.',
    mainEntity: {
      '@type': 'Organization',
      name: 'Birdiva',
      review: reviews,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: 5,
        reviewCount: 4,
        bestRating: 5,
      },
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default function ClientsPage() {
  return (
    <>
      <ClientsJsonLd />
      <ClientsContent />
    </>
  )
}
