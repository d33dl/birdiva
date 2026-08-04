import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Toast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'

const meta: Meta<typeof Toast> = {
    title: 'Design System/Toast',
    component: Toast,
    parameters: { layout: 'centered' },
    decorators: [
        (Story) => (
            <div style={{ fontFamily: '"Google Sans Flex", sans-serif', minWidth: 360 }}>
                <Story />
            </div>
        ),
    ],
    argTypes: {
        state: { control: 'select', options: ['neutral', 'success', 'warning', 'error'] },
        title: { control: 'text' },
        description: { control: 'text' },
    },
    args: {
        state: 'neutral',
        title: 'Connection request sent',
        description: 'Your message will be delivered once they accept.',
    },
}
export default meta
type Story = StoryObj<typeof Toast>

export const Neutral: Story = {
    args: {
        state: 'neutral',
        title: 'Automation started',
        description: 'Your campaign is now running in the background.',
    },
}

export const Success: Story = {
    args: {
        state: 'success',
        title: 'Message delivered',
        description: 'John Doe accepted your connection request.',
    },
}

export const Warning: Story = {
    args: {
        state: 'warning',
        title: 'Rate limit approaching',
        description: "You've sent 45 of 50 allowed messages today.",
    },
}

export const Error: Story = {
    args: {
        state: 'error',
        title: 'Action failed',
        description: 'Could not send message. LinkedIn session may have expired.',
    },
}

export const WithAction: Story = {
    args: {
        state: 'error',
        title: 'Session expired',
        description: 'Re-connect your LinkedIn account to continue.',
        action: <Button variant="secondary" size="sm">Reconnect</Button>,
    },
}

export const WithClose: Story = {
    args: {
        state: 'success',
        title: 'Campaign completed',
        onClose: () => {},
    },
}

export const AllStates: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }} className="flex flex-col gap-4">
            <Toast state="neutral" title="Automation started" description="Your campaign is now running." />
            <Toast state="success" title="Message delivered" description="John Doe accepted your connection." />
            <Toast state="warning" title="Rate limit approaching" description="45 of 50 messages sent today." />
            <Toast state="error" title="Action failed" description="LinkedIn session may have expired." onClose={() => {}} />
        </div>
    ),
    parameters: { controls: { disable: true } },
}
