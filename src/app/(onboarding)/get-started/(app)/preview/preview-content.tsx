'use client'

import { useRouter } from 'next/navigation'
import { AccountReport } from '@/components/account-detail/AccountReport'
import { ReportPaywall } from '@/components/onboarding/ReportPaywall'
import { Button } from '@/components/ui/Button'
import { Chip } from '@/components/ui/Chip'
import { Icon } from '@/components/ui/Icon'
import { useOnboarding } from '@/lib/onboarding/store'
import { summariseTargeting } from '@/lib/onboarding/targeting'
import { useFlowGuard } from '@/lib/onboarding/useFlowGuard'
import {
    LOCKED_SECTION_KEYS_FOR,
    buildPreviewReport,
    companyNameFrom,
} from '@/lib/mock-data/onboarding'

export function PreviewContent() {
    const ready = useFlowGuard(['source', 'user', 'generated'])
    const router = useRouter()
    const source = useOnboarding((s) => s.source)
    const unlocked = useOnboarding((s) => s.unlocked)
    const targeting = useOnboarding((s) => s.targeting)
    const reset = useOnboarding((s) => s.reset)
    const summary = useOnboarding((s) => s.summary)

    if (!ready) return null

    const report = buildPreviewReport(source, unlocked, summary)
    const locked = unlocked ? [] : LOCKED_SECTION_KEYS_FOR(report)
    const name = companyNameFrom(source)
    const sourceLabel =
        source?.kind === 'website' ? `Website: ${source.host}` : `Uploaded deck: ${source?.filename ?? ''}`

    return (
        <AccountReport
            data={report}
            lockedSections={locked}
            sourceLabel={sourceLabel}
            showBackButton={false}
            stickyNav={unlocked}
            headerChip={
                <Chip
                    leading={<Icon name="target" size={14} />}
                    trailing={<Icon name="edit" size={14} />}
                    title="Edit target settings"
                    onClick={() => router.push('/get-started/target-settings')}
                >
                    {summariseTargeting(targeting)}
                </Chip>
            }
            paywall={
                unlocked ? undefined : <ReportPaywall companyName={name} lockedCount={locked.length} />
            }
            headerActions={
                <>
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                            reset()
                            router.push('/')
                        }}
                    >
                        <Icon name="refresh" size={16} />
                        Start over
                    </Button>
                    {unlocked ? (
                        <Button variant="success" size="sm" disabled>
                            <Icon name="check_circle" size={16} />
                            Full report unlocked
                        </Button>
                    ) : (
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={() => router.push('/get-started/checkout')}
                        >
                            <Icon name="lock_open" size={16} />
                            Unlock full report
                        </Button>
                    )}
                </>
            }
        />
    )
}
