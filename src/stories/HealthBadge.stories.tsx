import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { HealthBadge } from '@/components/ui/HealthBadge'
import type { HealthStatus } from '@/types/dashboard'

const STATUSES: HealthStatus[] = ['healthy', 'shadow-ban', 'restricted', 'banned']

const meta: Meta<typeof HealthBadge> = {
    title: 'Design System/HealthBadge',
    component: HealthBadge,
    parameters: { layout: 'centered' },
    argTypes: { status: { control: 'select', options: STATUSES } },
    args: { status: 'healthy' },
}
export default meta
type Story = StoryObj<typeof HealthBadge>

export const Default: Story = {}

export const AllStatuses: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {STATUSES.map((status) => (
                <HealthBadge key={status} status={status} />
            ))}
        </div>
    ),
}
