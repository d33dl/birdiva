import type { Metadata } from 'next'
import { ContactContent } from './contact-content'

export const metadata: Metadata = {
  title: 'Contact — Talk to a Senior Strategist',
  description:
    'Book a strategy call with Birdiva. A senior strategist (not a chatbot) reviews every form within one business day. Tell us where you are and we\'ll show you where this goes.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Birdiva — Start the Conversation',
    description:
      'A senior strategist reads every form. Hear back within one business day with a tailored recommendation.',
    url: '/contact',
  },
}

function ContactJsonLd() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Birdiva',
      description: 'Get in touch with Birdiva for sales enablement and outbound GTM services.',
      mainEntity: {
        '@type': 'Organization',
        name: 'Birdiva',
        email: 'hello@birdiva.com',
        areaServed: ['EU', 'US', 'LATAM'],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: 'hello@birdiva.com',
          availableLanguage: ['English'],
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What happens after I submit the contact form?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A strategist reviews your context within 24 hours. We send back a tailored recommendation — tier, motion, timing. If it\'s a fit, we book a 30-minute working call to scope it together.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where does Birdiva operate?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Remote, with senior reps across EU, US, and LATAM. Most clients work with us in their local timezone.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I email Birdiva directly instead of using the form?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Reach us at hello@birdiva.com — for founders who\'d rather email than fill forms.',
          },
        },
      ],
    },
  ]
  return (
    <>
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
    </>
  )
}

export default function ContactPage() {
  return (
    <>
      <ContactJsonLd />
      <ContactContent />
    </>
  )
}
