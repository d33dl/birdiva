import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Attachment } from '@/components/ui/Attachment'

const meta: Meta<typeof Attachment> = {
    title: 'Design System/Attachment',
    component: Attachment,
    parameters: { layout: 'centered' },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', padding: 24, background: '#f9f8ff' }}>
            <Story />
        </div>
    )],
}
export default meta
type Story = StoryObj<typeof Attachment>

export const Default: Story = {
    args: { filename: 'filename.pdf', state: 'default' },
}

export const Focused: Story = {
    args: { filename: 'filename.pdf', state: 'default', focus: true },
}

export const HoverPressed: Story = {
    args: { filename: 'filename.pdf', state: 'hover' },
}

export const Disabled: Story = {
    args: { filename: 'filename.pdf', state: 'disabled' },
}

export const AllVariants: Story = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
            <Attachment filename="filename.pdf" state="default" />
            <Attachment filename="filename.pdf" state="default" focus />
            <Attachment filename="filename.pdf" state="hover" />
            <Attachment filename="filename.pdf" state="disabled" />
            <Attachment filename="birdiva-pitch-deck.pdf" state="default" />
        </div>
    ),
    parameters: { controls: { disable: true } },
}
