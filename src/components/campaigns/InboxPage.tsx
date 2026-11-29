'use client'

import { useMemo, useState } from 'react'
import { Select } from '@/components/ui/Select'
import { threadsFor } from '@/lib/campaigns/inbox'
import { useCampaigns } from '@/lib/campaigns/store'
import { useCampaignModel, useCustomerSession } from '@/lib/campaigns/useCampaignViews'
import { InboxView } from './InboxView'
import { CampaignPage, PageHeader } from './shared'

export function InboxPage() {
    const { views, sims } = useCampaignModel(2000)
    const session = useCustomerSession()
    const senders = useCampaigns((s) => s.senders)
    const [campaign, setCampaign] = useState('all')

    const launched = views.filter((v) => sims[v.id] && !v.isDraft)
    const threads = useMemo(
        () =>
            launched
                .filter((v) => campaign === 'all' || v.id === campaign)
                .flatMap((v) => threadsFor(v, sims[v.id], session.companyName))
                .sort((a, b) => b.repliedDay - a.repliedDay),
        [launched, sims, campaign, session.companyName]
    )

    return (
        <CampaignPage>
            <PageHeader
                title="Inbox"
                subtitle="Replies to your campaigns, synced from GetSales. Answer here and it goes out on LinkedIn."
                actions={
                    launched.length > 1 ? (
                        <div className="cmp-field cmp-field--inline">
                            <span id="inbox-campaign" className="cmp-field-label">Campaign</span>
                            <Select
                                className="cmp-select"
                                labelId="inbox-campaign"
                                value={campaign}
                                onChange={setCampaign}
                                options={[
                                    { value: 'all', label: 'All campaigns' },
                                    ...launched.map((v) => ({ value: v.id, label: v.name.split(' · ')[0] + (v.version > 1 ? ` v${v.version}` : '') })),
                                ]}
                            />
                        </div>
                    ) : undefined
                }
            />
            <InboxView
                threads={threads}
                sender={senders[0] ?? null}
                emptyText={
                    launched.length
                        ? 'No replies yet. They usually start on day 2 or 3 of a campaign.'
                        : 'Replies appear here once a campaign is running.'
                }
            />
        </CampaignPage>
    )
}
