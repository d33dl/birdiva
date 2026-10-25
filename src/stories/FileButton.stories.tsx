import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { FileButton } from '@/components/ui/FileButton'

const meta: Meta<typeof FileButton> = {
    title: 'Design System/FileButton',
    component: FileButton,
    parameters: { layout: 'centered' },
    argTypes: {
        disabled: { control: 'boolean' },
        active: { control: 'boolean' },
        multiple: { control: 'boolean' },
        icon: { control: 'text' },
    },
    args: { label: 'Attach a deck', accept: '.pdf,.ppt,.pptx,.key', disabled: false, active: false },
}
export default meta
type Story = StoryObj<typeof FileButton>

export const Default: Story = {
    render: (args) => {
        const [picked, setPicked] = useState<string | null>(null)
        return (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <FileButton {...args} onFiles={(f) => setPicked(f[0]?.name ?? null)} />
                <span style={{ fontSize: 13, color: '#7e7c8b' }}>{picked ?? 'Nothing attached'}</span>
            </div>
        )
    },
}

export const Active: Story = { args: { active: true }, render: (args) => <FileButton {...args} onFiles={() => {}} /> }
export const Disabled: Story = { args: { disabled: true }, render: (args) => <FileButton {...args} onFiles={() => {}} /> }
