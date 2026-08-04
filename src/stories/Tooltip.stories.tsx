import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Tooltip, TooltipBubble } from '@/components/ui/Tooltip'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

const meta: Meta = {
    title: 'Design System/Tooltip',
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif', padding: '60px 40px' }}><Story /></div>],
}
export default meta
type Story = StoryObj

export const Default: Story = {
    render: () => (
        <Tooltip content="Regenerate message">
            <Button variant="tertiary" size="sm"><Icon name="refresh" size={16} />Regenerate</Button>
        </Tooltip>
    ),
}

export const OnIcon: Story = {
    render: () => (
        <Tooltip content="View LinkedIn profile">
            <button className="text-[var(--color-icon-primary)] hover:text-[var(--color-btn-primary-hover)] p-1 rounded transition-colors">
                <Icon name="open_in_new" size={20} />
            </button>
        </Tooltip>
    ),
}

export const LongContent: Story = {
    render: () => (
        <Tooltip content="Send a connection request with a personalised message to this lead">
            <Button variant="primary" size="sm"><Icon name="person_add" size={16} />Connect</Button>
        </Tooltip>
    ),
}

export const BubblePreview: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <TooltipBubble>Regenerate</TooltipBubble>
            <TooltipBubble>Send connection request</TooltipBubble>
            <TooltipBubble>View LinkedIn profile</TooltipBubble>
        </div>
    ),
    parameters: { controls: { disable: true } },
    name: 'Bubble (static preview)',
}
