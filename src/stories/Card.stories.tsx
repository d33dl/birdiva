import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Card } from '@/components/ui/Card'

const meta: Meta<typeof Card> = {
    title: 'Design System/Card',
    component: Card,
    parameters: { layout: 'centered' },
    argTypes: {
        padding: { control: 'radio', options: ['none', 'sm', 'md', 'lg'] },
        tone: { control: 'radio', options: ['default', 'muted', 'accent'] },
        gap: { control: 'number' },
    },
    args: { padding: 'md', tone: 'default', gap: 8 },
}
export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
    args: {
        children: (
            <>
                <strong>Card title</strong>
                <span style={{ color: '#7e7c8b' }}>Supporting copy inside the surface.</span>
            </>
        ),
    },
}

export const Tones: Story = {
    render: (args) => (
        <div style={{ display: 'flex', gap: 12 }}>
            {(['default', 'muted', 'accent'] as const).map((tone) => (
                <Card key={tone} {...args} tone={tone} style={{ width: 180 }}>
                    <strong>{tone}</strong>
                    <span style={{ color: '#7e7c8b' }}>Surface tone</span>
                </Card>
            ))}
        </div>
    ),
}

export const AsForm: Story = {
    args: {
        as: 'form',
        padding: 'lg',
        children: <span>Rendered as a &lt;form&gt; element via the `as` prop.</span>,
    },
}
