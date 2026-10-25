'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import { LOCKED_SECTION_LABELS } from '@/lib/mock-data/onboarding'

export interface ReportPaywallProps {
    companyName: string
    lockedCount: number
}

/** Overlay shown across the locked half of the GTM report. */
export function ReportPaywall({ companyName, lockedCount }: ReportPaywallProps) {
    const router = useRouter()

    return (
        <Card padding="lg" gap={14} className="report-paywall-card">
            <span className="report-paywall-icon">
                <Icon name="lock" size={24} />
            </span>

            <h2 className="report-paywall-title">
                {lockedCount} more sections of {companyName}&apos;s GTM are ready
            </h2>

            <p className="report-paywall-copy">
                Nine more scored accounts, nine more buying signals, full ICP and personas,
                geography sequencing, and written outreach cadences — all generated, all waiting.
            </p>

            <ul className="report-paywall-list">
                {LOCKED_SECTION_LABELS.map((label) => (
                    <li key={label}>
                        <Icon name="lock" size={14} />
                        <span>{label}</span>
                    </li>
                ))}
            </ul>

            <div className="onboarding-actions onboarding-actions--center">
                <Button variant="secondary" onClick={() => router.push('/contact')}>
                    Talk to us first
                </Button>
                <Button variant="primary" onClick={() => router.push('/get-started/checkout')}>
                    Unlock the full GTM
                </Button>
            </div>
        </Card>
    )
}
