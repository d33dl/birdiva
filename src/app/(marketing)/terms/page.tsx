import type { Metadata } from 'next'
import { LegalPage } from '@/components/marketing/LegalPage'

export const metadata: Metadata = {
    title: 'Terms of Service — Birdiva',
    description: 'The terms covering use of Birdiva’s GTM platform and services.',
    alternates: { canonical: '/terms' },
}

export default function TermsPage() {
    return (
        <LegalPage
            title="Terms of Service"
            updated="24 October 2026"
            sections={[
                {
                    heading: '1. What Birdiva provides',
                    body: [
                        'Birdiva generates go-to-market research and, on paid plans, provides sales services delivered by Birdiva personnel. The research is produced from material you supply and from publicly available sources.',
                        'Output is decision support, not professional advice. You remain responsible for your commercial decisions and for complying with the laws that apply to your outreach.',
                    ],
                },
                {
                    heading: '2. Your account',
                    body: [
                        'You must provide accurate account information and are responsible for activity under your account. You must have authority to share any company material you upload.',
                    ],
                },
                {
                    heading: '3. Material you upload',
                    body: [
                        'You keep ownership of everything you upload. You grant Birdiva a limited licence to process that material solely to produce and improve your reports.',
                        'You must not upload material you lack the rights to share, or that contains personal data beyond ordinary business contact details.',
                    ],
                },
                {
                    heading: '4. Plans, billing and cancellation',
                    body: [
                        'Paid plans are billed monthly in advance and renew until cancelled. Cancellation takes effect at the end of the current billing period. Prices exclude VAT and other applicable taxes.',
                    ],
                },
                {
                    heading: '5. Acceptable use',
                    body: [
                        'Do not use Birdiva to send unlawful communications, to scrape or resell our output as a competing dataset, or to attempt to disrupt the service.',
                    ],
                },
                {
                    heading: '6. Liability',
                    body: [
                        'The service is provided as-is to the extent permitted by law. Birdiva’s aggregate liability is limited to the fees you paid in the twelve months before the claim.',
                    ],
                },
                {
                    heading: '7. Changes and contact',
                    body: [
                        'We will give notice of material changes to these terms. Questions go to legal@birdiva.com.',
                    ],
                },
            ]}
        />
    )
}
