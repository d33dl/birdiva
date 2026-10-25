import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ProgressBar } from '@/components/ui/ProgressBar'

const meta: Meta<typeof ProgressBar> = {
    title: 'Design System/ProgressBar',
    component: ProgressBar,
    parameters: { layout: 'padded' },
    argTypes: {
        value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
        showValue: { control: 'boolean' },
    },
    args: { value: 42, showValue: true, label: 'Generation progress' },
}
export default meta
type Story = StoryObj<typeof ProgressBar>

export const Default: Story = {}

export const Steps: Story = {
    render: (args) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: 420 }}>
            {[0, 25, 50, 75, 100].map((v) => (
                <ProgressBar key={v} {...args} value={v} />
            ))}
        </div>
    ),
}
