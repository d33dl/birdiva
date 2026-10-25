import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { StatCard } from '@/components/ui/StatCard'

const meta: Meta<typeof StatCard> = {
    title: 'Design System/StatCard',
    component: StatCard,
    parameters: { layout: 'centered' },
    argTypes: {
        value: { control: 'number' },
        label: { control: 'text' },
        rate: { control: { type: 'range', min: 0, max: 1, step: 0.01 } },
    },
    args: { value: 1284, label: 'Contacts reached', rate: 0.24 },
}
export default meta
type Story = StoryObj<typeof StatCard>

export const Default: Story = {}
export const WithoutRate: Story = { args: { rate: undefined } }

export const Row: Story = {
    render: (args) => (
        <div style={{ display: 'flex', gap: 12 }}>
            <StatCard {...args} value={1284} label="Reached" rate={0.24} />
            <StatCard {...args} value={312} label="Replied" rate={0.301} />
            <StatCard {...args} value={48} label="Meetings" rate={undefined} />
        </div>
    ),
}
