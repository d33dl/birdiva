'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Callout } from '@/components/ui/Callout'
import { Card } from '@/components/ui/Card'
import { HealthBadge } from '@/components/ui/HealthBadge'
import { Icon } from '@/components/ui/Icon'
import { useCampaigns } from '@/lib/campaigns/store'
import { useCampaignModel } from '@/lib/campaigns/useCampaignViews'
import { AddSenderDrawer } from './AddSenderDrawer'
import { CampaignPage, PageHeader } from './shared'

export function SendersPage() {
    const senders = useCampaigns((s) => s.senders)
    const removeSender = useCampaigns((s) => s.removeSender)
    const dailyLimit = useCampaigns((s) => s.schedule.dailyLimit)
    const { views } = useCampaignModel(5000)
    const [drawerOpen, setDrawerOpen] = useState(false)

    const waiting = views.filter((v) => v.isDraft).length
    const running = views.filter((v) => v.phase === 'live' || v.phase === 'paused')

    return (
        <CampaignPage>
            <PageHeader
                title="Connect senders"
                subtitle="LinkedIn profiles your campaigns send from. More senders work through lead lists faster."
                actions={
                    senders.length > 0 ? (
                        <Button variant="primary" onClick={() => setDrawerOpen(true)}>
                            <Icon name="add" size={18} /> Add sender
                        </Button>
                    ) : undefined
                }
            />

            {senders.length === 0 ? (
                <Callout
                    tone="warning"
                    icon="person_alert"
                    title="No LinkedIn sender yet"
                    action={
                        <Button variant="primary" size="sm" onClick={() => setDrawerOpen(true)}>
                            Add LinkedIn sender
                        </Button>
                    }
                >
                    {waiting > 0
                        ? `${waiting} ${waiting === 1 ? 'campaign is' : 'campaigns are'} waiting for a profile to send from.`
                        : 'Connect a profile to start sending.'}
                </Callout>
            ) : (
                <ul className="cmp-stack cmp-stack--tight cmp-plain-list" aria-label="Senders">
                    {senders.map((s) => {
                        const using = running.filter((v) => v.senderIds.includes(s.id)).length
                        return (
                            <Card as="li" key={s.id} padding="md" style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                                <Avatar type="client" initials={s.initials} size="md" alt="" />
                                <div className="cmp-row-main">
                                    <span className="cmp-sender-name">{s.name}</span>
                                    <span className="cmp-muted">
                                        {s.headline} · {dailyLimit} requests a day · {using} running{' '}
                                        {using === 1 ? 'campaign' : 'campaigns'}
                                    </span>
                                </div>
                                <div className="cmp-row-side">
                                    <HealthBadge status={s.health} />
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => removeSender(s.id)}
                                        disabled={using > 0}
                                        title={using > 0 ? 'Pause or finish its campaigns first' : undefined}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            </Card>
                        )
                    })}
                </ul>
            )}

            {senders.length > 0 && waiting > 0 && (
                <Callout
                    title={`${waiting} ${waiting === 1 ? 'campaign' : 'campaigns'} ready to launch`}
                    action={
                        <Link href="/automation/launch">
                            <Button variant="primary" size="sm">Review &amp; launch</Button>
                        </Link>
                    }
                >
                    Your sender is connected. Review the lead lists and start.
                </Callout>
            )}

            <AddSenderDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </CampaignPage>
    )
}
