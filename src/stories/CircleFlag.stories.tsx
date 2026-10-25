import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { CircleFlag } from '@/components/ui/CircleFlag'

const meta: Meta<typeof CircleFlag> = {
    title: 'Design System/CircleFlag',
    component: CircleFlag,
    parameters: { layout: 'centered' },
    argTypes: {
        code: { control: 'text' },
        size: { control: 'radio', options: ['xs', 'sm', 'md', 'lg'] },
    },
    args: { code: 'cz', size: 'md' },
}
export default meta
type Story = StoryObj<typeof CircleFlag>

export const Default: Story = {}

export const Sizes: Story = {
    render: (args) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
                <CircleFlag key={size} {...args} size={size} />
            ))}
        </div>
    ),
}

export const Markets: Story = {
    render: (args) => (
        <div style={{ display: 'flex', gap: 10 }}>
            {['cz', 'pl', 'de', 'ro', 'hu', 'sk'].map((code) => (
                <CircleFlag key={code} {...args} code={code} />
            ))}
        </div>
    ),
}
