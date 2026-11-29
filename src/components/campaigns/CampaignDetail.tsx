'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Callout } from '@/components/ui/Callout'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Chip'
import { Icon } from '@/components/ui/Icon'
import { Note } from '@/components/ui/Note'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { StatCard } from '@/components/ui/StatCard'
import { threadsFor } from '@/lib/campaigns/inbox'
import { useCampaigns } from '@/lib/campaigns/store'
import { leadsFor, useCampaignModel, useCustomerSession } from '@/lib/campaigns/useCampaignViews'
import { DAY_MS } from '@/lib/campaigns/simulate'
import { InboxView } from './InboxView'
import { LeadTable } from './LeadTable'
import { CampaignPage, PageHeader, PhaseChip, dayLabel, fmt } from './shared'
import { useCampaignActions } from './useCampaignActions'

export function CampaignDetail({ id }: { id: string }) {
    const { views, sims } = useCampaignModel()
    const session = useCustomerSession()
    const senders = useCampaigns((s) => s.senders)
    const actions = useCampaignActions()
    const [tab, setTab] = useState<'leads' | 'inbox'>('leads')

    const v = views.find((x) => x.id === id)
    const back = (
        <Link href="/automation/automation" className="cmp-back">
            <Icon name="arrow_back" size={16} /> Campaigns
        </Link>
    )

    if (!v) {
        return (
            <CampaignPage>
                <PageHeader back={back} title="Campaign not found" />
                <Callout title="This campaign no longer exists">
                    It may belong to an earlier report. Your current campaigns are on the Campaigns page.
                </Callout>
            </CampaignPage>
        )
    }

    const sim = sims[v.id]
    const parent = v.parentId ? views.find((x) => x.id === v.parentId) : null
    const child = v.supersededBy ? views.find((x) => x.id === v.supersededBy) : null
    const threads = sim ? threadsFor(v, sim, session.companyName) : []
    const sender = senders.find((s) => v.senderIds.includes(s.id)) ?? senders[0] ?? null

    return (
        <CampaignPage>
            <PageHeader
                back={back}
                title={
                    <span className="cmp-title-row">
                        <span className="cmp-row-icon" aria-hidden="true">
                            <Icon name={v.icon} size={20} />
                        </span>
                        {v.name}
                    </span>
                }
                subtitle={
                    <span className="cmp-title-meta">
                        <PhaseChip phase={v.phase} />
                        <span>{v.buyingRole}</span>
                        <span aria-hidden="true">·</span>
                        <span>{v.segmentLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{v.marketLabel}</span>
                        {v.version > 1 && <Chip size="sm" tone="accent">v{v.version}</Chip>}
                    </span>
                }
                actions={
                    <>
                        {!v.isDraft && (
                            <Link href={`/automation/builder?campaign=${v.id}`}>
                                <Button variant="secondary" size="sm">
                                    <Icon name="account_tree" size={16} /> Sequence
                                </Button>
                            </Link>
                        )}
                        {v.phase === 'live' && (
                            <Button variant="secondary" size="sm" onClick={() => actions.pause(v.id)}>
                                <Icon name="pause" size={16} /> Pause
                            </Button>
                        )}
                        {v.phase === 'paused' && (
                            <Button variant="primary" size="sm" onClick={() => actions.resume(v.id)}>
                                <Icon name="play_arrow" size={16} /> Resume
                            </Button>
                        )}
                        {v.isDraft && v.phase !== 'generating' && (
                            <Link href={actions.launchHref(v)}>
                                <Button variant="primary" size="sm">
                                    <Icon name="rocket_launch" size={16} /> Review &amp; launch
                                </Button>
                            </Link>
                        )}
                    </>
                }
            />

            {v.phase === 'drained' && sim && !child && (
                <Callout
                    icon="autorenew"
                    title="Pipeline drained"
                    action={
                        <Button variant="primary" size="sm" onClick={() => actions.refreshPipeline(v, sim)}>
                            Refresh pipeline
                        </Button>
                    }
                >
                    Every lead in this list has been worked. Refreshing starts version {v.version + 1} with fresh leads and what
                    this run learned. This version keeps its own numbers.
                </Callout>
            )}
            {child && (
                <Note tone="info">
                    Replaced by <Link href={`/automation/campaigns/${child.id}`} className="cmp-link">version {child.version}</Link>.
                    These numbers are final.
                </Note>
            )}
            {v.phase === 'paused' && <Note tone="warning">Paused. No requests or messages go out until you resume.</Note>}
            {v.phase === 'needs-sender' && (
                <Note tone="warning">
                    Needs a LinkedIn sender before it can start. <Link href="/automation/connect-senders" className="cmp-link">Add one</Link>.
                </Note>
            )}

            {v.learnings.length > 0 && (
                <Card padding="md" gap={12} tone="accent">
                    <h2 className="cmp-card-title">
                        <Icon name="auto_awesome" size={18} /> What changed from{' '}
                        {parent ? (
                            <Link href={`/automation/campaigns/${parent.id}`} className="cmp-link">version {v.version - 1}</Link>
                        ) : (
                            `version ${v.version - 1}`
                        )}
                    </h2>
                    <ul className="cmp-learnings">
                        {v.learnings.map((l) => (
                            <li key={l}>{l}</li>
                        ))}
                    </ul>
                </Card>
            )}

            {sim && (
                <>
                    <div className="cmp-stats">
                        <StatCard value={sim.totals.invited} label="Connection requests" />
                        <StatCard value={sim.totals.connected} rate={sim.totals.acceptRate} label="Accepted" />
                        <StatCard value={sim.totals.messaged} label="Messages sent" />
                        <StatCard value={sim.totals.replied} rate={sim.totals.replyRate} label="Replies" />
                    </div>
                    <Card padding="md" gap={8}>
                        <div className="cmp-progress-head">
                            <span>
                                {fmt(sim.totals.invited)} of {fmt(sim.totals.leads)} leads contacted
                            </span>
                            <span className="cmp-muted">
                                {v.phase === 'drained'
                                    ? `Finished in ${Math.ceil(sim.drainDay)} days`
                                    : `${dayLabel(sim.days)} of about ${Math.ceil(sim.drainDay)}`}
                            </span>
                        </div>
                        <ProgressBar value={sim.progress * 100} label="Share of leads contacted" />
                        <span className="cmp-muted cmp-demo-note">
                            Prototype: campaign time runs at one day every {DAY_MS / 1000} seconds.
                        </span>
                    </Card>
                </>
            )}

            <div className="cmp-tabs" role="group" aria-label="Show">
                <Chip tone={tab === 'leads' ? 'accent' : 'default'} pressed={tab === 'leads'} onClick={() => setTab('leads')}>
                    Leads · {fmt(v.leadCount - v.excludedLeadIds.length)}
                </Chip>
                <Chip tone={tab === 'inbox' ? 'accent' : 'default'} pressed={tab === 'inbox'} onClick={() => setTab('inbox')}>
                    Inbox · {threads.length}
                </Chip>
            </div>

            {tab === 'leads' &&
                (sim ? (
                    <LeadTable mode="status" outcomes={sim.outcomes} />
                ) : (
                    <LeadTable
                        mode="review"
                        leads={leadsFor(v)}
                        excluded={v.excludedLeadIds}
                        onExcludedChange={(ids) => useCampaigns.getState().setDraftExclusions(v.id, ids)}
                    />
                ))}
            {tab === 'inbox' && (
                <InboxView
                    threads={threads}
                    sender={sender}
                    showCampaign={false}
                    emptyText={v.isDraft ? 'Replies show up here once the campaign is running.' : 'No replies yet. They usually start on day 2 or 3.'}
                />
            )}
        </CampaignPage>
    )
}
