import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { MessageBubble, ChatMessage } from '@/components/ui/MessageBubble'

const meta: Meta = {
    title: 'Design System/MessageBubble',
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif', width: 660 }}><Story /></div>],
}
export default meta
type Story = StoryObj

export const Received: Story = {
    render: () => (
        <MessageBubble type="received">
            👋 Hi! I'm your GTM Strategy Assistant. Let's build your go-to-market plan together. Start by uploading your pitch deck.
        </MessageBubble>
    ),
}

export const Sent: Story = {
    render: () => (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <MessageBubble type="sent">Uploaded: birdiva.pdf</MessageBubble>
        </div>
    ),
}

export const WithAvatarBirdiva: Story = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <ChatMessage type="received" avatarType="birdiva">
                👋 Hi! I'm your GTM Strategy Assistant. Let's build your go-to-market plan together. Start by uploading your pitch deck.
            </ChatMessage>
            <ChatMessage type="sent" avatarType="client">
                Uploaded: birdiva.pdf
            </ChatMessage>
        </div>
    ),
}

export const Conversation: Story = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <ChatMessage type="received" avatarType="birdiva">
                👋 Hi! I'm your GTM Strategy Assistant. Let's build your go-to-market plan together. Start by uploading your pitch deck.
            </ChatMessage>
            <ChatMessage type="sent" avatarType="client">
                Uploaded: birdiva.pdf
            </ChatMessage>
            <ChatMessage type="received" avatarType="birdiva">
                Great! I'm analyzing your pitch deck now. This will take just a moment...
            </ChatMessage>
        </div>
    ),
    parameters: { controls: { disable: true } },
}
