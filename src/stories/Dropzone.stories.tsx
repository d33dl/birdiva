import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Dropzone } from '@/components/ui/Dropzone'

const meta: Meta<typeof Dropzone> = {
    title: 'Design System/Dropzone',
    component: Dropzone,
    parameters: { layout: 'padded' },
    argTypes: {
        disabled: { control: 'boolean' },
        icon: { control: 'text' },
        multiple: { control: 'boolean' },
    },
    args: {
        accept: '.pdf,.ppt,.pptx,.key',
        title: 'Drag & drop your deck, or browse',
        hint: 'PDF, PPT, PPTX or Keynote · up to 25 MB',
        icon: 'upload_file',
        disabled: false,
    },
}
export default meta
type Story = StoryObj<typeof Dropzone>

export const Default: Story = {
    render: (args) => {
        const [picked, setPicked] = useState<string | null>(null)
        return (
            <div style={{ width: 460, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Dropzone {...args} onFile={(f) => setPicked(`${f.name} (${f.size} bytes)`)} />
                {picked && <span style={{ color: '#7e7c8b', fontSize: 13 }}>Picked: {picked}</span>}
            </div>
        )
    },
}

export const Multiple: Story = {
    args: { multiple: true },
    render: (args) => {
        const [picked, setPicked] = useState<string[]>([])
        return (
            <div style={{ width: 460, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Dropzone {...args} onFiles={(fs) => setPicked(fs.map((f) => f.name))} />
                {picked.length > 0 && (
                    <span style={{ color: '#7e7c8b', fontSize: 13 }}>Picked: {picked.join(', ')}</span>
                )}
            </div>
        )
    },
}

export const Disabled: Story = {
    args: { disabled: true },
    render: (args) => (
        <div style={{ width: 460 }}>
            <Dropzone {...args} onFile={() => {}} />
        </div>
    ),
}
