'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Toast } from '@/components/ui/Toast'
import { DashboardEmptyState } from '@/components/dashboard/DashboardEmptyState'
import { DashboardFrame, DashboardOverview } from '@/components/dashboard/DashboardView'
import { datedDaily, defaultDateRange, inRange, type DatedPoint } from '@/lib/campaigns/dates'
import { DAY_MS } from '@/lib/campaigns/simulate'
import { useCampaigns } from '@/lib/campaigns/store'
import { useCampaignModel } from '@/lib/campaigns/useCampaignViews'
import type { DateRange, SenderRow, SenderStats, WeeklyChartPoint } from '@/types/dashboard'
import { AddSenderDrawer } from './AddSenderDrawer'
import { LaunchedCampaignsTable } from './LaunchedCampaignsTable'
import { SectionTitle } from './shared'

function statsOf(points: DatedPoint[]): SenderStats {
    const sum = (k: 'invited' | 'connected' | 'messaged' | 'replied') => points.reduce((s, p) => s + p[k], 0)
    const invited = sum('invited')
    const connected = sum('connected')
    const messaged = sum('messaged')
    const replied = sum('replied')
    return {
        connectionsSent: invited,
        connectionsAccepted: connected,
        connectionsAcceptedRate: invited ? connected / invited : 0,
        messagesSent: messaged,
        messagesReplied: replied,
        messagesRepliedRate: messaged ? replied / messaged : 0,
    }
}

const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const dayLabel = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

/** The outreach dashboard for a customer's own campaigns, in the standard dashboard layout. */
export function CustomerDashboard() {
    const { views, sims, now } = useCampaignModel()
    const senders = useCampaigns((s) => s.senders)
    const params = useSearchParams()
    const router = useRouter()
    const [selected, setSelected] = useState('all')
    const [dateRange, setDateRange] = useState<DateRange>(() => defaultDateRange())
    const [drawerOpen, setDrawerOpen] = useState(false)
    const [launchedToast, setLaunchedToast] = useState<number | null>(() => Number(params.get('launched')) || null)

    // Show the "launched" confirmation once, then drop it from the URL.
    useEffect(() => {
        if (!launchedToast) return
        router.replace('/automation/dashboard', { scroll: false })
        const id = window.setTimeout(() => setLaunchedToast(null), 5000)
        return () => window.clearTimeout(id)
    }, [launchedToast, router])

    const launched = views.filter((v) => sims[v.id] && !v.isDraft)
    const waiting = views.filter((v) => v.isDraft)
    const scope = selected === 'all' ? launched : launched.filter((v) => v.id === selected)

    // Each campaign's days on the calendar, inside the chosen date range.
    const today = new Date(now)
    const pointsById = new Map(
        scope.map((v) => [v.id, datedDaily(sims[v.id], today).filter((p) => inRange(p.date, dateRange))])
    )
    const allPoints = [...pointsById.values()].flat()
    const totals = statsOf(allPoints)

    // Running totals per date: today is part-finished, so per-day values would read as a drop.
    const dates = [...new Set(allPoints.map((p) => dayKey(p.date)))].sort()
    const chartData: WeeklyChartPoint[] = dates.map((key) => {
        const s = statsOf(allPoints.filter((p) => dayKey(p.date) <= key))
        return {
            week: dayLabel(allPoints.find((p) => dayKey(p.date) === key)!.date),
            connectionsSent: s.connectionsSent,
            connectionsAccepted: s.connectionsAccepted,
            messagesSent: s.messagesSent,
            messagesReplied: s.messagesReplied,
        }
    })
    if (chartData.length === 1) {
        chartData.unshift({ week: 'Launch', connectionsSent: 0, connectionsAccepted: 0, messagesSent: 0, messagesReplied: 0 })
    }

    const senderRows: SenderRow[] = senders.map((s) => {
        const mine = scope.filter((v) => v.senderIds.includes(s.id))
        return {
            id: s.id,
            name: s.name,
            avatarUrl: null,
            campaignName: `${mine.length} ${mine.length === 1 ? 'campaign' : 'campaigns'}`,
            health: s.health,
            stats: statsOf(mine.flatMap((v) => pointsById.get(v.id) ?? [])),
        }
    })

    return (
        <DashboardFrame subtitle="Check your latest campaign performance here">
            {launched.length === 0 ? (
                <div style={{ backgroundColor: '#ffffff', borderRadius: 8 }}>
                    <DashboardEmptyState
                        icon={senders.length ? 'rocket_launch' : 'person_alert'}
                        title={`${waiting.length} ${waiting.length === 1 ? 'campaign is' : 'campaigns are'} waiting for your approval`}
                        description={
                            senders.length
                                ? 'Your report built one campaign per ICP. Review the lead lists and start them; results show up here.'
                                : 'Your report built one campaign per ICP. Connect a LinkedIn profile to send from, then launch.'
                        }
                        actionLabel={senders.length ? 'Review & launch' : 'Add LinkedIn sender'}
                        onCreateCampaign={() => (senders.length ? router.push('/automation/launch') : setDrawerOpen(true))}
                    />
                </div>
            ) : (
                <DashboardOverview
                    campaignOptions={[
                        { value: 'all', label: 'All campaigns' },
                        ...launched.map((v) => ({
                            value: v.id,
                            label: v.name.split(' · ')[0] + (v.version > 1 ? ` v${v.version}` : ''),
                        })),
                    ]}
                    selectedCampaign={selected}
                    onCampaignChange={setSelected}
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                    totals={totals}
                    chartData={chartData}
                    senders={senderRows}
                    chartFootnote={
                        <p className="cmp-muted cmp-demo-note">
                            Prototype: campaign time runs at one day every {DAY_MS / 1000} seconds.
                        </p>
                    }
                >
                    <section className="cmp-section cmp-dash-campaigns" aria-label="Campaigns">
                        <SectionTitle count={launched.length}>Campaigns</SectionTitle>
                        <LaunchedCampaignsTable views={launched} sims={sims} />
                        {waiting.length > 0 && (
                            <p className="cmp-muted">
                                {waiting.length} more {waiting.length === 1 ? 'campaign is' : 'campaigns are'} awaiting approval on the{' '}
                                <Link href="/automation/automation" className="cmp-link">Campaigns</Link> page.
                            </p>
                        )}
                    </section>
                </DashboardOverview>
            )}

            {launchedToast && (
                <div className="cmp-toast" role="status">
                    <Toast
                        state="success"
                        title={`${launchedToast} ${launchedToast === 1 ? 'campaign is' : 'campaigns are'} live`}
                        description="First connection requests are going out now."
                        onClose={() => setLaunchedToast(null)}
                    />
                </div>
            )}

            <AddSenderDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </DashboardFrame>
    )
}
