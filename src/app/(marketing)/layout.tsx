import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { LandingNav, LandingFooter } from '@/components/marketing/shared'

const SITE_URL = 'https://birdiva.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Birdiva — Sales Enablement Partner for Outbound GTM',
    template: '%s | Birdiva',
  },
  description:
    'Birdiva is the sales enablement partner for companies starting their outbound GTM journey. AI-powered market research paired with senior reps from Deel, Oracle, and Checklens.',
  keywords: [
    'sales enablement', 'outbound sales', 'GTM', 'go-to-market', 'lead generation',
    'B2B sales', 'ICP', 'sales development', 'SDR', 'pipeline generation',
    'founder-led sales', 'sales playbook', 'outbound agency',
  ],
  authors: [{ name: 'Birdiva' }],
  creator: 'Birdiva',
  publisher: 'Birdiva',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Birdiva',
    title: 'Birdiva — Sales Enablement Partner for Outbound GTM',
    description:
      'From pitch deck to scalable sales motion. AI-powered GTM engine + senior reps from Deel, Oracle, and Checklens.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Birdiva — Sales Enablement Partner' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Birdiva — Sales Enablement Partner for Outbound GTM',
    description:
      'From pitch deck to scalable sales motion. AI-powered GTM engine + senior reps.',
    images: ['/og-image.png'],
  },
}

function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Birdiva',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description:
      'Sales enablement partner for companies starting their outbound GTM journey. AI-powered market research paired with senior reps.',
    email: 'hello@birdiva.com',
    areaServed: ['EU', 'US', 'LATAM'],
    knowsAbout: [
      'Sales Enablement', 'Outbound Sales', 'Go-to-Market Strategy',
      'Lead Generation', 'B2B Sales Development', 'ICP Development',
    ],
    sameAs: [],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: 'var(--color-bg-primary)', fontFamily: 'var(--font-commissioner)' }}>
      <OrganizationJsonLd />
      <LandingNav />
      <main className="landing-main">
        {children}
      </main>
      <LandingFooter />
    </div>
  )
}
