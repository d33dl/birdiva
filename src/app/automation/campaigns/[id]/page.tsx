'use client'

import { use, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CampaignDetail } from '@/components/campaigns/CampaignDetail'
import { useCustomerSession } from '@/lib/campaigns/useCampaignViews'

export default function CampaignPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const router = useRouter()
    const session = useCustomerSession()

    useEffect(() => {
        if (session.ready && !session.active) router.replace('/automation/automation')
    }, [session.ready, session.active, router])

    if (!session.ready || !session.active) return null
    return <CampaignDetail id={id} />
}
