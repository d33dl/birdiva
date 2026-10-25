import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Textarea } from '@/components/ui/Textarea'

const meta: Meta<typeof Textarea> = {
    title: 'Design System/Textarea',
    component: Textarea,
    parameters: { layout: 'padded' },
    argTypes: {
        state: { control: 'radio', options: ['default', 'error', 'disabled'] },
        showCount: { control: 'boolean' },
        rows: { control: 'number' },
    },
    args: {
        label: 'Who should we target?',
        hint: 'Segment, geography, and industries.',
        placeholder: 'Mid-market companies in…',
        state: 'default',
        showCount: true,
        maxLength: 500,
        rows: 4,
    },
}
export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
    render: (args) => {
        const [value, setValue] = useState(
            'Mid-market companies in Central and Eastern Europe. Focus industries: financial services, healthcare, and automotive manufacturing.'
        )
        return <Textarea {...args} value={value} onChange={(e) => setValue(e.target.value)} />
    },
}

export const Empty: Story = { args: { value: '' } }

/** Labels carry accent weight — a textarea reads as its own section. */
export const Pair: Story = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 520 }}>
            <Textarea
                label="Summary of Vispera"
                hint="What we understood about your product."
                value="Vispera sells a B2B platform that replaces a slow, manual internal process."
                rows={4}
                onChange={() => {}}
            />
            <Textarea
                label="Who should we target?"
                hint="Segment, geography, and industries."
                value="Mid-market companies in Central and Eastern Europe."
                rows={3}
                onChange={() => {}}
            />
        </div>
    ),
}
export const Error: Story = { args: { value: '', state: 'error', hint: 'This field is required.' } }
export const Disabled: Story = { args: { value: 'Read only', state: 'disabled' } }
