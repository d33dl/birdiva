import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

const meta: Meta<typeof Button> = {
    title: 'Design System/Button',
    component: Button,
    parameters: { layout: 'centered' },
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'tertiary', 'inverted', 'success', 'ghost'],
        },
        size: {
            control: 'radio',
            options: ['md', 'sm'],
        },
        disabled: { control: 'boolean' },
        loading: { control: 'boolean' },
        children: { control: 'text' },
    },
    args: {
        children: 'Button',
        variant: 'primary',
        size: 'md',
        disabled: false,
        loading: false,
    },
}
export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = { args: { variant: 'primary', children: 'Continue' } }
export const Secondary: Story = { args: { variant: 'secondary', children: 'Cancel' } }
export const Tertiary: Story = { args: { variant: 'tertiary', children: 'Learn more' } }
export const Inverted: Story = {
    args: { variant: 'inverted', children: 'Get started' },
    parameters: { backgrounds: { default: 'brand' } },
    decorators: [
        (Story) => (
            <div className="p-8 rounded-xl bg-[var(--color-brand)]">
                <Story />
            </div>
        ),
    ],
}
export const Success: Story = { args: { variant: 'success', children: 'Connected' } }
export const Disabled: Story = { args: { variant: 'primary', children: 'Unavailable', disabled: true } }
export const Loading: Story = { args: { variant: 'primary', children: 'Saving…', loading: true } }
export const SmallSize: Story = { args: { variant: 'primary', size: 'sm', children: 'Send message' } }

export const AllVariants: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }} className="flex flex-wrap gap-4 items-center">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="tertiary">Tertiary</Button>
            <Button variant="success">Success</Button>
            <Button variant="primary" disabled>Disabled</Button>
            <Button variant="primary" loading>Loading</Button>
        </div>
    ),
    parameters: { controls: { disable: true } },
}

export const BothSizes: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }} className="flex gap-4 items-center">
            <Button variant="primary" size="md">Medium (default)</Button>
            <Button variant="primary" size="sm">Small</Button>
        </div>
    ),
    parameters: { controls: { disable: true } },
}

export const WithIcons: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }} className="flex flex-wrap gap-4 items-center">
            <Button variant="primary"><Icon name="send" size={18} />Send message</Button>
            <Button variant="primary"><Icon name="person_add" size={18} />Connect</Button>
            <Button variant="secondary"><Icon name="edit" size={18} />Edit campaign</Button>
            <Button variant="tertiary"><Icon name="analytics" size={18} />View stats</Button>
            <Button variant="success"><Icon name="check" size={18} />Connected</Button>
            <Button variant="primary" size="sm"><Icon name="play_arrow" size={16} filled />Start</Button>
            <Button variant="secondary" size="sm"><Icon name="pause" size={16} filled />Pause</Button>
        </div>
    ),
    parameters: { controls: { disable: true } },
}
