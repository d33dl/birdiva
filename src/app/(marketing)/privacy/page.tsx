import type { Metadata } from 'next'
import { LegalPage } from '@/components/marketing/LegalPage'

export const metadata: Metadata = {
    title: 'Privacy Policy — Birdiva',
    description: 'What Birdiva collects, why, and the rights you have over it.',
    alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
    return (
        <LegalPage
            title="Privacy Policy"
            updated="24 October 2026"
            sections={[
                {
                    heading: 'Who we are',
                    body: [
                        'Birdiva is the controller for personal data processed through this site and the platform. Contact privacy@birdiva.com for anything in this policy.',
                    ],
                },
                {
                    heading: 'What we collect',
                    body: [
                        'Account data: your name, work email and the organisation you sign up with, received from Google when you sign in.',
                        'Material you submit: the website address or deck you provide, and the targeting settings you enter.',
                        'Usage data: pages viewed and steps completed, used to understand where the product is confusing.',
                        'Billing data: handled by our payment processor. Birdiva does not store card numbers.',
                    ],
                },
                {
                    heading: 'Why we process it',
                    body: [
                        'To provide the service you asked for (contract), to keep it secure and improve it (legitimate interests), and to meet accounting and tax obligations (legal obligation).',
                    ],
                },
                {
                    heading: 'Who we share it with',
                    body: [
                        'Processors acting on our instructions: cloud hosting, our payment processor, and the analytics and email tooling we use to run the service. We do not sell personal data.',
                    ],
                },
                {
                    heading: 'How long we keep it',
                    body: [
                        'Account and report data is kept while your account is active and for 12 months afterwards. Billing records are kept as long as tax law requires. Uploaded material is deleted on request.',
                    ],
                },
                {
                    heading: 'Your rights',
                    body: [
                        'If you are in the UK or EEA you can request access, correction, deletion, restriction, portability, or object to processing based on legitimate interests. Write to privacy@birdiva.com; you may also complain to your local supervisory authority.',
                    ],
                },
                {
                    heading: 'Cookies',
                    body: [
                        'We use cookies and similar storage that are strictly necessary to keep you signed in and to remember your progress through onboarding. Analytics storage is only set with your consent.',
                    ],
                },
            ]}
        />
    )
}
