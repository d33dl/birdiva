import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { ReviewTray } from '@/components/ui/ReviewTray'
import { Button } from '@/components/ui/Button'
import { CommentCard } from '@/components/ui/CommentCard'
import { Icon } from '@/components/ui/Icon'

const meta: Meta<typeof ReviewTray> = {
    title: 'Design System/ReviewTray',
    component: ReviewTray,
    parameters: { layout: 'padded' },
    decorators: [(Story) => <div style={{ maxWidth: 640, margin: '0 auto', paddingTop: 280 }}><Story /></div>],
}
export default meta
type Story = StoryObj<typeof ReviewTray>

function Demo({ startExpanded }: { startExpanded: boolean }) {
    const [expanded, setExpanded] = useState(startExpanded)
    return (
        <ReviewTray
            summary="3 comments on 2 blocks"
            expanded={expanded}
            onToggle={() => setExpanded((v) => !v)}
            actions={
                <Button variant="primary" size="sm">
                    <Icon name="auto_mode" size={16} />
                    Regenerate
                </Button>
            }
        >
            <CommentCard number={1} body="Lead with the DORA deadline." context="Executive summary" />
            <CommentCard number={2} body="Weight healthcare higher." context="Industry targets" />
            <CommentCard number={3} body="Add a Czech-language variant." context="Outreach cadences" />
        </ReviewTray>
    )
}

export const Collapsed: Story = { render: () => <Demo startExpanded={false} /> }
export const Expanded: Story = { render: () => <Demo startExpanded /> }

/** Nothing to list yet: the summary is a hint, and the leading control starts the work. */
export const Idle: Story = {
    render: () => (
        <ReviewTray
            summary="Leave comments on any block, then regenerate"
            expanded={false}
            onToggle={() => {}}
            expandable={false}
            leading={
                <Button variant="secondary" size="sm">
                    <Icon name="add_comment" size={16} />
                    Comment
                </Button>
            }
            actions={
                <Button variant="primary" size="sm" disabled>
                    <Icon name="auto_mode" size={16} />
                    Regenerate
                </Button>
            }
        />
    ),
}
