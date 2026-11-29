'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Callout } from '@/components/ui/Callout'
import { Icon } from '@/components/ui/Icon'
import { Note } from '@/components/ui/Note'
import { Card } from '@/components/ui/Card'
import { useCampaigns } from '@/lib/campaigns/store'
import { useCampaignModel } from '@/lib/campaigns/useCampaignViews'
import type { CampaignView } from '@/lib/campaigns/types'
import { AddSenderDrawer } from './AddSenderDrawer'
import { LaunchedCampaignsTable } from './LaunchedCampaignsTable'
import { CampaignPage, PageHeader, PhaseChip, SectionTitle, fmt } from './shared'
import { useCampaignActions } from './useCampaignActions'

/**
 * The customer's Campaigns page. There is no empty state: right after the
 * report, every ICP is already here as a campaign waiting for approval.
 */
export function CampaignsBoard() {
    const { views, sims } = useCampaignModel()
    const senders = useCampaigns((s) => s.senders)
    const [drawerOpen, setDrawerOpen] = useState(false)

    const waiting = views.filter((v) => v.isDraft)
    const running = views.filter((v) => v.phase === 'live' || v.phase === 'paused')
    const drained = views.filter((v) => v.phase === 'drained' && !v.supersededBy)
    const history = views.filter((v) => v.phase === 'drained' && v.supersededBy)
    const generating = waiting.some((v) => v.phase === 'generating')
    const launchable = waiting.filter((v) => v.phase !== 'generating')

    return (
        <CampaignPage>
            <PageHeader
                title="Campaigns"
                subtitle="Built from your GTM report: one LinkedIn campaign per ICP, aimed at your target markets."
                actions={
                    launchable.length > 0 && senders.length > 0 ? (
                        <Link href="/automation/launch">
                            <Button variant="primary">
                                <Icon name="rocket_launch" size={18} />
                                Review &amp; launch {launchable.length}
                            </Button>
                        </Link>
                    ) : undefined
                }
            />

            {waiting.length > 0 && senders.length === 0 && (
                <Callout
                    tone="warning"
                    icon="person_alert"
                    title={`${waiting.length} ${waiting.length === 1 ? 'campaign is' : 'campaigns are'} ready, but there is no one to send them`}
                    action={
                        <Button variant="primary" size="sm" onClick={() => setDrawerOpen(true)}>
                            Add LinkedIn sender
                        </Button>
                    }
                >
                    Campaigns send from a LinkedIn profile. Connect yours, review the lead lists and start them all at once.
                </Callout>
            )}

            {generating && (
                <Note tone="info">Your report is regenerating. Campaigns waiting for approval will update when it finishes.</Note>
            )}

            {waiting.length > 0 && (
                <section className="cmp-section">
                    <SectionTitle count={waiting.length}>Awaiting approval</SectionTitle>
                    <div className="cmp-stack cmp-stack--tight">
                        {waiting.map((v) => (
                            <DraftRow key={v.id} view={v} canLaunch={senders.length > 0} />
                        ))}
                    </div>
                </section>
            )}

            {running.length > 0 && (
                <section className="cmp-section">
                    <SectionTitle count={running.length}>Running</SectionTitle>
                    <LaunchedCampaignsTable views={running} sims={sims} />
                </section>
            )}

            {drained.length > 0 && (
                <section className="cmp-section">
                    <SectionTitle count={drained.length}>Pipeline drained</SectionTitle>
                    <LaunchedCampaignsTable views={drained} sims={sims} />
                </section>
            )}

            {history.length > 0 && (
                <section className="cmp-section">
                    <SectionTitle count={history.length}>Earlier versions</SectionTitle>
                    <LaunchedCampaignsTable views={history} sims={sims} />
                </section>
            )}

            <AddSenderDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </CampaignPage>
    )
}

/** A campaign waiting for approval: the brief, its list size and the way to launch it. */
function DraftRow({ view: v, canLaunch }: { view: CampaignView; canLaunch: boolean }) {
    const actions = useCampaignActions()
    return (
        <Card padding="md" aria-label={v.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <span className="cmp-row-icon" aria-hidden="true">
                <Icon name={v.icon} size={20} />
            </span>
            <div className="cmp-row-main">
                <Link href={`/automation/campaigns/${v.id}`} className="cmp-row-name">
                    {v.name}
                </Link>
                <span className="cmp-muted">
                    {v.buyingRole} · {fmt(v.leadCount - v.excludedLeadIds.length)} leads
                    {v.version > 1 ? ` · version ${v.version}` : ''}
                </span>
            </div>
            <div className="cmp-row-side">
                <PhaseChip phase={v.phase} />
                {v.phase !== 'generating' && canLaunch && (
                    <Link href={actions.launchHref(v)}>
                        <Button variant="secondary" size="sm">Review &amp; launch</Button>
                    </Link>
                )}
            </div>
        </Card>
    )
}
