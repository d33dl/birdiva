import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { CommentComposer } from '@/components/ui/CommentComposer'

const meta: Meta<typeof CommentComposer> = {
    title: 'Design System/CommentComposer',
    component: CommentComposer,
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
}
export default meta
type Story = StoryObj<typeof CommentComposer>

export const New: Story = {
    render: () => {
        const [saved, setSaved] = useState<string | null>(null)
        return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <CommentComposer onSubmit={setSaved} onCancel={() => setSaved(null)} />
                {saved && <span style={{ fontSize: 13, color: '#7e7c8b' }}>Saved: {saved}</span>}
            </div>
        )
    },
}

export const Editing: Story = {
    args: {
        initialValue: 'Drop Nordics — we have no presence there yet.',
        submitLabel: 'Save',
        onSubmit: () => {},
        onCancel: () => {},
    },
}
