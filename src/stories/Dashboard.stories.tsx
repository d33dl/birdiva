import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { StatCard } from '@/components/ui/StatCard'
import { HealthBadge } from '@/components/ui/HealthBadge'
import { DateRangePicker } from '@/components/ui/DateRangePicker'
import { SenderTable } from '@/components/dashboard/SenderTable'
import { DashboardEmptyState } from '@/components/dashboard/DashboardEmptyState'
import { MOCK_DASHBOARD_DATA } from '@/lib/mock-data/dashboard'
import type { DateRange } from '@/types/dashboard'
import { useState } from 'react'

const meta: Meta = {
    title: 'Design System/Dashboard',
    parameters: { layout: 'padded' },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', background: '#fbfaff', padding: 24, minHeight: '100vh' }}>
            <Story />
        </div>
    )],
}
export default meta
type Story = StoryObj

// ─── StatCard ────────────────────────────────────────────────────────────────

export const StatCards: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: 12 }}>
            <StatCard value={1376} label="Connections sent" />
            <StatCard value={358} rate={0.24} label="Connections accepted" />
            <StatCard value={498} label="Messages sent" />
            <StatCard value={150} rate={0.301} label="Messages replied" />
        </div>
    ),
}

// ─── HealthBadge ─────────────────────────────────────────────────────────────

export const HealthBadges: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <HealthBadge status="healthy" />
            <HealthBadge status="shadow-ban" />
            <HealthBadge status="restricted" />
            <HealthBadge status="banned" />
        </div>
    ),
    parameters: { layout: 'centered' },
}

// ─── DateRangePicker ──────────────────────────────────────────────────────────

export const DateRangePickerStory: Story = {
    name: 'DateRangePicker',
    render: () => {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const from = new Date(today)
        from.setDate(from.getDate() - 30)
        const [value, setValue] = useState<DateRange>({ preset: 'last30', from, to: today })
        return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <DateRangePicker value={value} onChange={setValue} />
                <p style={{ fontSize: 12, color: '#7e7c8b', fontFamily: '"Google Sans Flex", sans-serif' }}>
                    Selected: {value.from.toDateString()} → {value.to.toDateString()} ({value.preset})
                </p>
            </div>
        )
    },
}

// ─── SenderTable ──────────────────────────────────────────────────────────────

export const SenderTablePopulated: Story = {
    render: () => (
        <SenderTable
            totalStats={MOCK_DASHBOARD_DATA.totalStats}
            senders={MOCK_DASHBOARD_DATA.senders}
        />
    ),
}

export const SenderTableSingleRow: Story = {
    render: () => (
        <SenderTable
            totalStats={MOCK_DASHBOARD_DATA.senders[0].stats}
            senders={[MOCK_DASHBOARD_DATA.senders[0]]}
        />
    ),
}

// ─── Empty state ──────────────────────────────────────────────────────────────

export const EmptyState: Story = {
    render: () => (
        <div style={{ backgroundColor: '#ffffff', borderRadius: 8 }}>
            <DashboardEmptyState onCreateCampaign={() => alert('Navigate to automation builder')} />
        </div>
    ),
}

/** A customer whose report built campaigns that are waiting to be approved. */
export const AwaitingApproval: Story = {
    render: () => (
        <div style={{ backgroundColor: '#ffffff', borderRadius: 8 }}>
            <DashboardEmptyState
                icon="rocket_launch"
                title="4 campaigns are waiting for your approval"
                description="Your report built one campaign per ICP. Review the lead lists and start them; results show up here."
                actionLabel="Review & launch"
                onCreateCampaign={() => {}}
            />
        </div>
    ),
}

// ─── Full dashboard (assembled) ───────────────────────────────────────────────

import { AreaChart } from '@/components/ui/charts/AreaChart'

export const FullDashboard: Story = {
    render: () => {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const from = new Date(today)
        from.setDate(from.getDate() - 30)
        const [dateRange, setDateRange] = useState<DateRange>({ preset: 'last30', from, to: today })
        const { totalStats, chartData, senders } = MOCK_DASHBOARD_DATA

        return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                {/* Header */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <h1 style={{ fontSize: 'var(--text-h1-size)', fontWeight: 'var(--text-h1-weight)', lineHeight: 'var(--text-h1-lh)', color: '#2e2a41', margin: 0 }}>
                        Your Dashboard
                    </h1>
                    <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#2e2a41', margin: 0 }}>
                        Check your latest campaign performance here
                    </p>
                </div>

                {/* Filters + cards */}
                <div style={{ display: 'flex', gap: 12, alignItems: 'stretch' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div style={{ backgroundColor: '#ffffff', borderRadius: 8, height: 48, width: 242, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: 15, color: '#2e2a41', fontFamily: '"Google Sans Flex", sans-serif' }}>All campaigns</span>
                        </div>
                        <DateRangePicker value={dateRange} onChange={setDateRange} />
                    </div>
                    <StatCard value={totalStats.connectionsSent} label="Connections sent" />
                    <StatCard value={totalStats.connectionsAccepted} rate={totalStats.connectionsAcceptedRate} label="Connections accepted" />
                    <StatCard value={totalStats.messagesSent} label="Messages sent" />
                    <StatCard value={totalStats.messagesReplied} rate={totalStats.messagesRepliedRate} label="Messages replied" />
                </div>

                {/* Chart */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: 8, padding: 20 }}>
                    <AreaChart
                        data={chartData} xKey="week" height={261} showLegend
                        series={[
                            { key: 'connectionsSent',     label: 'Connections sent',     color: '#7b61ff' },
                            { key: 'connectionsAccepted', label: 'Connections accepted',  color: '#41dbb6' },
                            { key: 'messagesSent',        label: 'Messages sent',         color: '#ffce6f' },
                            { key: 'messagesReplied',     label: 'Messages replied',      color: '#c7bfe9' },
                        ]}
                    />
                </div>

                {/* Table */}
                <SenderTable totalStats={totalStats} senders={senders} />
            </div>
        )
    },
    parameters: { layout: 'fullscreen' },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', background: '#fbfaff', padding: 40, minHeight: '100vh' }}>
            <Story />
        </div>
    )],
}

export const FullDashboardEmpty: Story = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <div>
                <h1 style={{ fontSize: 'var(--text-h1-size)', fontWeight: 'var(--text-h1-weight)', lineHeight: 'var(--text-h1-lh)', color: '#2e2a41', margin: 0 }}>
                    Your Dashboard
                </h1>
                <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#2e2a41', margin: 0, marginTop: 4 }}>
                    Check your latest campaign performance here
                </p>
            </div>
            <div style={{ backgroundColor: '#ffffff', borderRadius: 8 }}>
                <DashboardEmptyState onCreateCampaign={() => alert('Navigate to automation builder')} />
            </div>
        </div>
    ),
    parameters: { layout: 'fullscreen' },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', background: '#fbfaff', padding: 40, minHeight: '100vh' }}>
            <Story />
        </div>
    )],
}
