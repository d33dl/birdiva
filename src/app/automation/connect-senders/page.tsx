'use client'

import { SendersPage } from '@/components/campaigns/SendersPage'
import { CampaignPage, PageHeader } from '@/components/campaigns/shared'
import { Callout } from '@/components/ui/Callout'
import { useCustomerSession } from '@/lib/campaigns/useCampaignViews'

export default function ConnectSenders() {
    const session = useCustomerSession()
    if (!session.ready) return null
    if (!session.active) {
        return (
            <CampaignPage>
                <PageHeader title="Connect senders" />
                <Callout title="Unlock your GTM report first">Senders are connected once your report and its campaigns are ready.</Callout>
            </CampaignPage>
        )
    }
    return <SendersPage />
}
