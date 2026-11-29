'use client'

import { Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import { LaunchWizard } from '@/components/campaigns/LaunchWizard'
import { useCustomerSession } from '@/lib/campaigns/useCampaignViews'

export default function LaunchPage() {
    return (
        <Suspense fallback={null}>
            <Launch />
        </Suspense>
    )
}

function Launch() {
    const params = useSearchParams()
    const router = useRouter()
    const session = useCustomerSession()

    // Launching needs an unlocked report: its ICPs are the campaigns.
    useEffect(() => {
        if (session.ready && !session.active) router.replace('/automation/automation')
    }, [session.ready, session.active, router])

    if (!session.ready || !session.active) return null
    return <LaunchWizard campaignId={params.get('campaign')} icpKey={params.get('icp')} />
}
