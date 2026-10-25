import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { CheckPill } from '@/components/ui/CheckPill'

const meta: Meta<typeof CheckPill> = {
    title: 'Design System/CheckPill',
    component: CheckPill,
    parameters: { layout: 'padded' },
    argTypes: { disabled: { control: 'boolean' } },
    args: { label: '51-200', checked: true, disabled: false },
}
export default meta
type Story = StoryObj<typeof CheckPill>

export const Default: Story = { render: (args) => <CheckPill {...args} onChange={() => {}} /> }

export const Group: Story = {
    render: () => {
        const [picked, setPicked] = useState<string[]>(['51-200', '201-500'])
        const bands = ['1-10', '11-50', '51-200', '201-500', '501-1,000', '1,001-5,000', '10,001+']
        return (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {bands.map((b) => (
                    <CheckPill
                        key={b}
                        label={b}
                        checked={picked.includes(b)}
                        onChange={() =>
                            setPicked((p) => (p.includes(b) ? p.filter((x) => x !== b) : [...p, b]))
                        }
                    />
                ))}
            </div>
        )
    },
}

export const Disabled: Story = {
    args: { disabled: true, checked: false },
    render: (args) => <CheckPill {...args} onChange={() => {}} />,
}
