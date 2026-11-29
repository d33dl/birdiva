'use client'

import { useId, type ReactNode } from 'react'
import { DateRangePicker } from '@/components/ui/DateRangePicker'
import { Select, type SelectOption } from '@/components/ui/Select'
import { StatCard } from '@/components/ui/StatCard'
import { AreaChart } from '@/components/ui/charts/AreaChart'
import { SenderTable } from '@/components/dashboard/SenderTable'
import type { DateRange, SenderRow, SenderStats, WeeklyChartPoint } from '@/types/dashboard'

/**
 * The outreach dashboard layout, shared by the admin demo and a customer's own
 * campaigns: header, then filters stacked beside the four stat cards, the
 * activity chart and the sender table.
 */

export function DashboardFrame({ subtitle, children }: { subtitle: string; children: ReactNode }) {
    return (
        <div style={{
            paddingTop: 'var(--spacing-xxxl)',
            paddingRight: 'var(--spacing-xxxl)',
            paddingBottom: 'var(--spacing-xxxl)',
            paddingLeft: 'var(--spacing-m)',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: '"Google Sans Flex", sans-serif',
            minHeight: '100%',
        }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)', marginBottom: 'var(--spacing-xxxl)' }}>
                <h1 style={{
                    fontSize: 'var(--text-h1-size)',
                    fontWeight: 'var(--text-h1-weight)',
                    lineHeight: 'var(--text-h1-lh)',
                    color: '#2e2a41',
                    margin: 0,
                }}>
                    Your Dashboard
                </h1>
                <p style={{
                    fontSize: 'var(--text-body-default-size)',
                    lineHeight: 'var(--text-body-default-lh)',
                    color: '#2e2a41',
                    margin: 0,
                }}>
                    {subtitle}
                </p>
            </div>
            {children}
        </div>
    )
}

export interface DashboardOverviewProps {
    campaignOptions: SelectOption[]
    selectedCampaign: string
    onCampaignChange: (id: string) => void
    dateRange: DateRange
    onDateRangeChange: (range: DateRange) => void
    totals: SenderStats
    chartData: WeeklyChartPoint[]
    senders: SenderRow[]
    /** Shown inside the chart card, under the chart. */
    chartFootnote?: ReactNode
    /** Anything below the sender table. */
    children?: ReactNode
}

export function DashboardOverview({
    campaignOptions,
    selectedCampaign,
    onCampaignChange,
    dateRange,
    onDateRangeChange,
    totals,
    chartData,
    senders,
    chartFootnote,
    children,
}: DashboardOverviewProps) {
    const labelId = useId()
    return (
        <>
            {/* ── Filters + stat cards row ── */}
            <div style={{ display: 'flex', gap: 'var(--spacing-m)', alignItems: 'stretch', marginBottom: 'var(--spacing-l)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-s)' }}>
                    <span id={labelId} className="sr-only">Campaign</span>
                    <Select
                        className="w-[242px]"
                        labelId={labelId}
                        value={selectedCampaign}
                        onChange={onCampaignChange}
                        options={campaignOptions}
                    />
                    <DateRangePicker value={dateRange} onChange={onDateRangeChange} />
                </div>

                <StatCard value={totals.connectionsSent} label="Connections sent" />
                <StatCard value={totals.connectionsAccepted} rate={totals.connectionsAcceptedRate} label="Connections accepted" />
                <StatCard value={totals.messagesSent} label="Messages sent" />
                <StatCard value={totals.messagesReplied} rate={totals.messagesRepliedRate} label="Messages replied" />
            </div>

            {/* ── Area chart ── */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: 8, padding: 'var(--spacing-l)', marginBottom: 'var(--spacing-l)' }}>
                <AreaChart
                    data={chartData}
                    xKey="week"
                    height={261}
                    showLegend
                    series={[
                        { key: 'connectionsSent', label: 'Connections sent', color: '#7b61ff' },
                        { key: 'connectionsAccepted', label: 'Connections accepted', color: '#41dbb6' },
                        { key: 'messagesSent', label: 'Messages sent', color: '#ffce6f' },
                        { key: 'messagesReplied', label: 'Messages replied', color: '#c7bfe9' },
                    ]}
                />
                {chartFootnote}
            </div>

            {/* ── Sender table ── */}
            <SenderTable totalStats={totals} senders={senders} />

            {children}
        </>
    )
}
