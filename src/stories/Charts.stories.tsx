import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { BarChart } from '@/components/ui/charts/BarChart'
import { LineChart } from '@/components/ui/charts/LineChart'
import { AreaChart } from '@/components/ui/charts/AreaChart'
import { DonutChart } from '@/components/ui/charts/DonutChart'

const meta: Meta = {
    title: 'Design System/Charts',
    parameters: { layout: 'padded' },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', padding: 24, background: '#f9f8ff', maxWidth: 860 }}>
            <Story />
        </div>
    )],
}
export default meta
type Story = StoryObj

// ─── Sample data ─────────────────────────────────────────────────────────────

const weeklyData = [
    { week: 'Mon', invites: 42, replies: 18, accepted: 9 },
    { week: 'Tue', invites: 58, replies: 24, accepted: 14 },
    { week: 'Wed', invites: 35, replies: 12, accepted: 6 },
    { week: 'Thu', invites: 71, replies: 31, accepted: 20 },
    { week: 'Fri', invites: 49, replies: 22, accepted: 11 },
    { week: 'Sat', invites: 20, replies: 8, accepted: 3 },
    { week: 'Sun', invites: 14, replies: 5, accepted: 2 },
]

const monthlyData = [
    { month: 'Jan', connections: 120, messages: 340 },
    { month: 'Feb', connections: 98,  messages: 290 },
    { month: 'Mar', connections: 145, messages: 410 },
    { month: 'Apr', connections: 162, messages: 480 },
    { month: 'May', connections: 134, messages: 395 },
    { month: 'Jun', connections: 178, messages: 530 },
]

const replyRateData = [
    { month: 'Jan', rate: 28 },
    { month: 'Feb', rate: 32 },
    { month: 'Mar', rate: 29 },
    { month: 'Apr', rate: 41 },
    { month: 'May', rate: 38 },
    { month: 'Jun', rate: 45 },
]

const funnelData = [
    { label: 'Invites sent',   value: 487, color: '#7b61ff' },
    { label: 'Accepted',       value: 214, color: '#c7bfe9' },
    { label: 'Replied',        value: 98,  color: '#41dbb6' },
    { label: 'Meeting booked', value: 31,  color: '#ffce6f' },
]

// ─── Stories ─────────────────────────────────────────────────────────────────

export const Bar: Story = {
    render: () => (
        <div>
            <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>
                Weekly outreach activity
            </h3>
            <BarChart
                data={weeklyData}
                xKey="week"
                series={[
                    { key: 'invites',  label: 'Invites sent' },
                    { key: 'replies',  label: 'Replies',      color: '#41dbb6' },
                    { key: 'accepted', label: 'Accepted',     color: '#ffce6f' },
                ]}
            />
        </div>
    ),
}

export const BarSingle: Story = {
    render: () => (
        <div>
            <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>
                Reply rate by month (%)
            </h3>
            <BarChart
                data={replyRateData}
                xKey="month"
                series={[{ key: 'rate', label: 'Reply rate %' }]}
                showLegend={false}
            />
        </div>
    ),
}

export const Line: Story = {
    render: () => (
        <div>
            <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>
                Connections & messages over time
            </h3>
            <LineChart
                data={monthlyData}
                xKey="month"
                series={[
                    { key: 'connections', label: 'New connections' },
                    { key: 'messages',    label: 'Messages sent', color: '#41dbb6' },
                ]}
            />
        </div>
    ),
}

export const LineDashed: Story = {
    render: () => (
        <div>
            <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>
                Reply rate trend with target
            </h3>
            <LineChart
                data={replyRateData.map(d => ({ ...d, target: 35 }))}
                xKey="month"
                series={[
                    { key: 'rate',   label: 'Actual rate' },
                    { key: 'target', label: 'Target',      color: '#c7bfe9', dashed: true },
                ]}
            />
        </div>
    ),
}

export const Area: Story = {
    render: () => (
        <div>
            <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>
                Outreach volume
            </h3>
            <AreaChart
                data={monthlyData}
                xKey="month"
                series={[
                    { key: 'connections', label: 'Connections' },
                    { key: 'messages',    label: 'Messages', color: '#41dbb6' },
                ]}
            />
        </div>
    ),
}

export const AreaStacked: Story = {
    render: () => (
        <div>
            <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>
                Stacked outreach volume
            </h3>
            <AreaChart
                data={monthlyData}
                xKey="month"
                stacked
                series={[
                    { key: 'connections', label: 'Connections' },
                    { key: 'messages',    label: 'Messages', color: '#41dbb6' },
                ]}
            />
        </div>
    ),
}

export const Donut: Story = {
    render: () => (
        <div>
            <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>
                Campaign funnel breakdown
            </h3>
            <DonutChart
                data={funnelData}
                centerValue="487"
                centerLabel="total sent"
                height={300}
            />
        </div>
    ),
}

export const AllCharts: Story = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
            <div>
                <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>Bar — weekly activity</h3>
                <BarChart data={weeklyData} xKey="week" series={[{ key: 'invites', label: 'Invites' }, { key: 'replies', label: 'Replies', color: '#41dbb6' }]} height={240} />
            </div>
            <div>
                <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>Line — monthly growth</h3>
                <LineChart data={monthlyData} xKey="month" series={[{ key: 'connections', label: 'Connections' }, { key: 'messages', label: 'Messages', color: '#41dbb6' }]} height={240} />
            </div>
            <div>
                <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>Area — stacked volume</h3>
                <AreaChart data={monthlyData} xKey="month" stacked series={[{ key: 'connections', label: 'Connections' }, { key: 'messages', label: 'Messages', color: '#41dbb6' }]} height={240} />
            </div>
            <div>
                <h3 style={{ fontSize: 'var(--text-body-headline-size)', fontWeight: 'var(--text-h5-weight)', color: '#2e2a41', marginBottom: 24 }}>Donut — funnel</h3>
                <DonutChart data={funnelData} centerValue="487" centerLabel="total sent" height={280} />
            </div>
        </div>
    ),
    parameters: { controls: { disable: true } },
}
