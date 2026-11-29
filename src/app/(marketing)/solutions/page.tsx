import type { Metadata } from 'next'
import { SolutionsContent } from './solutions-content'

export const metadata: Metadata = {
  title: 'Solutions — Founders and Sales Agencies',
  description:
    'Birdiva for tech founders without a sales team: GTM generation and automatic campaign launch, from strategy to first leads. Birdiva for sales agencies: pitch-ready GTMs for every client, billed by generations.',
  alternates: { canonical: '/solutions' },
  openGraph: {
    title: 'Birdiva Solutions — GTM to first leads, and GTMs for agencies',
    description:
      'Founders get a generated go-to-market and campaigns that launch themselves. Agencies walk into every client meeting with a researched GTM already built.',
    url: '/solutions',
  },
}

export default function SolutionsPage() {
  return <SolutionsContent />
}
