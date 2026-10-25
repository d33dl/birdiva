import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Icon } from '@/components/ui/Icon'

const SAMPLE = [
    'upload_file', 'link', 'lock', 'lock_open', 'description', 'language',
    'auto_awesome', 'target', 'check_circle', 'arrow_back', 'arrow_upward',
    'mail', 'refresh', 'delete_forever', 'open_in_new', 'auto_mode',
]

const meta: Meta<typeof Icon> = {
    title: 'Design System/Icon',
    component: Icon,
    parameters: { layout: 'centered' },
    argTypes: {
        name: { control: 'text' },
        size: { control: { type: 'range', min: 12, max: 48, step: 2 } },
        filled: { control: 'boolean' },
    },
    args: { name: 'auto_awesome', size: 24, filled: true },
}
export default meta
type Story = StoryObj<typeof Icon>

export const Default: Story = {}

export const Sizes: Story = {
    render: (args) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {[16, 20, 24, 32, 40].map((size) => (
                <Icon key={size} {...args} size={size} />
            ))}
        </div>
    ),
}

export const Gallery: Story = {
    render: (args) => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 90px)', gap: 16 }}>
            {SAMPLE.map((name) => (
                <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <Icon {...args} name={name} size={24} />
                    <span style={{ fontSize: 10, color: '#7e7c8b', textAlign: 'center' }}>{name}</span>
                </div>
            ))}
        </div>
    ),
}
