'use client'

import { useState, useMemo, useEffect } from 'react'
import { Icon } from '@/components/ui/Icon'
import { StatCard } from '@/components/ui/StatCard'
import { DateRangePicker } from '@/components/ui/DateRangePicker'
import { AreaChart } from '@/components/ui/charts/AreaChart'
import { SenderTable } from '@/components/dashboard/SenderTable'
import { DashboardEmptyState } from '@/components/dashboard/DashboardEmptyState'
import { MOCK_CAMPAIGNS, MOCK_DASHBOARD_DATA, getMockDataForCampaign } from '@/lib/mock-data/dashboard'
import type { DateRange } from '@/types/dashboard'

// ─── Default date range: last 30 days ─────────────────────────────────────────

function defaultDateRange(): DateRange {
    const to = new Date()
    to.setHours(0, 0, 0, 0)
    const from = new Date(to)
    from.setDate(from.getDate() - 30)
    return { preset: 'last30', from, to }
}

// ─── Campaign selector ────────────────────────────────────────────────────────
// Simple dropdown — will be replaced by a real API-backed selector.
// API: GET /api/automation/campaigns → Campaign[]

interface CampaignSelectorProps {
    campaigns: typeof MOCK_CAMPAIGNS
    selectedId: string
    onChange: (id: string) => void
}

function CampaignSelector({ campaigns, selectedId, onChange }: CampaignSelectorProps) {
    const [open, setOpen] = useState(false)
    const selected = campaigns.find(c => c.id === selectedId)
    const label = selected?.name ?? 'All campaigns'

    return (
        <div style={{ position: 'relative', display: 'inline-block', fontFamily: '"Google Sans Flex", sans-serif' }}>
            <button
                type="button"
                onClick={() => setOpen(o => !o)}
                style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    backgroundColor: '#ffffff', border: 'none', cursor: 'pointer',
                    borderRadius: 8, height: 48, width: 242, paddingLeft: 16, paddingRight: 16,
                    fontSize: 'var(--text-body-default-size)',
                    lineHeight: 'var(--text-body-default-lh)',
                    color: '#2e2a41',
                }}
            >
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</span>
                <Icon name="arrow_drop_down" size={24} className="text-[#2e2a41]" />
            </button>
            {open && (
                <div style={{
                    position: 'absolute', top: 'calc(100% + 8px)', left: 0, zIndex: 50,
                    backgroundColor: '#ffffff', borderRadius: 8,
                    boxShadow: 'var(--shadow-sm, 0 4px 12px 0 rgba(0,0,0,0.12))',
                    minWidth: 242, padding: 8,
                }}>
                    {[{ id: 'all', name: 'All campaigns' }, ...campaigns].map(c => (
                        <button
                            key={c.id}
                            type="button"
                            onClick={() => { onChange(c.id); setOpen(false) }}
                            style={{
                                display: 'block', width: '100%', textAlign: 'left',
                                border: 'none', cursor: 'pointer', borderRadius: 8,
                                padding: '8px 12px',
                                backgroundColor: selectedId === c.id ? '#f4f2ff' : 'transparent',
                                color: '#2e2a41',
                                fontSize: 'var(--text-caption-lg-size)',
                                lineHeight: 'var(--text-caption-lg-lh)',
                                fontFamily: '"Google Sans Flex", sans-serif',
                            }}
                        >
                            {c.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
    const [selectedCampaignId, setSelectedCampaignId] = useState<string>('all')
    const [dateRange, setDateRange] = useState<DateRange | null>(null)

    // Set date range on client only to avoid SSR/client hydration mismatch
    useEffect(() => { setDateRange(defaultDateRange()) }, [])

    // Toggle this to preview the empty state during development.
    // In production: derive from data.senders.length === 0.
    const isEmpty = false

    // Derive displayed data from selection
    // API: replace with useSWR/react-query call:
    //   GET /api/automation/dashboard?campaignId=...&from=...&to=...
    const data = useMemo(() => {
        if (selectedCampaignId === 'all') return MOCK_DASHBOARD_DATA
        return getMockDataForCampaign(selectedCampaignId)
    }, [selectedCampaignId])

    const { totalStats, chartData, senders } = data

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
            {/* ── Page header ── */}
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
                    Check your latest campaign performance here
                </p>
            </div>

            {isEmpty ? (
                <DashboardEmptyState onCreateCampaign={() => console.log('navigate to automation builder')} />
            ) : (
                <>
                    {/* ── Filters + stat cards row ── */}
                    <div style={{ display: 'flex', gap: 'var(--spacing-m)', alignItems: 'stretch', marginBottom: 'var(--spacing-l)' }}>
                        {/* Filters stack */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-s)' }}>
                            <CampaignSelector
                                campaigns={MOCK_CAMPAIGNS}
                                selectedId={selectedCampaignId}
                                onChange={setSelectedCampaignId}
                            />
                            {dateRange && <DateRangePicker value={dateRange} onChange={setDateRange} />}
                        </div>

                        {/* Stat cards */}
                        <StatCard
                            value={totalStats.connectionsSent}
                            label="Connections sent"
                        />
                        <StatCard
                            value={totalStats.connectionsAccepted}
                            rate={totalStats.connectionsAcceptedRate}
                            label="Connections accepted"
                        />
                        <StatCard
                            value={totalStats.messagesSent}
                            label="Messages sent"
                        />
                        <StatCard
                            value={totalStats.messagesReplied}
                            rate={totalStats.messagesRepliedRate}
                            label="Messages replied"
                        />
                    </div>

                    {/* ── Area chart ── */}
                    <div style={{ backgroundColor: '#ffffff', borderRadius: 8, padding: 'var(--spacing-l)', marginBottom: 'var(--spacing-l)' }}>
                        <AreaChart
                            data={chartData}
                            xKey="week"
                            height={261}
                            showLegend
                            series={[
                                { key: 'connectionsSent',    label: 'Connections sent',     color: '#7b61ff' },
                                { key: 'connectionsAccepted', label: 'Connections accepted', color: '#41dbb6' },
                                { key: 'messagesSent',       label: 'Messages sent',         color: '#ffce6f' },
                                { key: 'messagesReplied',    label: 'Messages replied',      color: '#c7bfe9' },
                            ]}
                        />
                    </div>

                    {/* ── Sender table ── */}
                    <SenderTable totalStats={totalStats} senders={senders} />
                </>
            )}
        </div>
    )
}
