import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { CommentPin } from '@/components/ui/CommentPin'

const meta: Meta<typeof CommentPin> = {
    title: 'Design System/CommentPin',
    component: CommentPin,
    parameters: { layout: 'centered' },
    argTypes: { number: { control: 'number' }, active: { control: 'boolean' } },
    args: { number: 1, active: false, label: 'Comment 1' },
}
export default meta
type Story = StoryObj<typeof CommentPin>

export const Default: Story = { args: { onClick: () => {} } }
export const Active: Story = { args: { active: true, onClick: () => {} } }
/** A draft pin marks where a comment is being written; it is not interactive. */
export const Draft: Story = { args: { number: undefined, label: 'New comment', active: true } }

export const Row: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: 16, padding: 12 }}>
            <CommentPin number={1} label="Comment 1" onClick={() => {}} />
            <CommentPin number={2} label="Comment 2" active onClick={() => {}} />
            <CommentPin number={12} label="Comment 12" onClick={() => {}} />
            <CommentPin label="New comment" />
        </div>
    ),
}
