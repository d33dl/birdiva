import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { CommentCard } from '@/components/ui/CommentCard'

const meta: Meta<typeof CommentCard> = {
    title: 'Design System/CommentCard',
    component: CommentCard,
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
}
export default meta
type Story = StoryObj<typeof CommentCard>

export const Default: Story = {
    render: () => {
        const [body, setBody] = useState('Weight healthcare higher than automotive — that is where our pipeline is.')
        return (
            <CommentCard
                number={2}
                body={body}
                context="Industry targets"
                meta="just now"
                onEdit={setBody}
                onDelete={() => setBody('(deleted)')}
                onJump={() => {}}
            />
        )
    },
}

export const ReadOnly: Story = {
    args: { number: 5, body: 'Too many Tier 2 accounts — tighten the criteria.', context: 'Accounts' },
}
