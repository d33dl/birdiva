'use client'

import { InboxPage } from '@/components/campaigns/InboxPage'
import { CampaignPage, PageHeader } from '@/components/campaigns/shared'
import { Callout } from '@/components/ui/Callout'
import { useCustomerSession } from '@/lib/campaigns/useCampaignViews'

export default function Inbox() {
    const session = useCustomerSession()
    if (!session.ready) return null
    if (!session.active) {
        return (
            <CampaignPage>
                <PageHeader title="Inbox" />
                <Callout title="No campaigns yet">Replies show up here once you launch campaigns from your GTM report.</Callout>
            </CampaignPage>
        )
    }
    return <InboxPage />
}
