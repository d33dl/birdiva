import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Input } from '@/components/ui/Input'
import { Icon } from '@/components/ui/Icon'

const meta: Meta<typeof Input> = {
    title: 'Design System/Input',
    component: Input,
    parameters: { layout: 'padded' },
    decorators: [
        (Story) => (
            <div style={{ fontFamily: '"Google Sans Flex", sans-serif', maxWidth: 400 }}>
                <Story />
            </div>
        ),
    ],
    argTypes: {
        inputSize: { control: 'radio', options: ['lg', 'md'] },
        state: { control: 'select', options: ['default', 'error', 'success', 'disabled'] },
        label: { control: 'text' },
        hint: { control: 'text' },
        placeholder: { control: 'text' },
    },
    args: {
        label: 'Email address',
        placeholder: 'you@example.com',
        inputSize: 'lg',
        state: 'default',
    },
}
export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {}

export const WithHint: Story = {
    args: { hint: "We'll never share your email." },
}

export const Error: Story = {
    args: {
        state: 'error',
        defaultValue: 'invalid-email',
        hint: 'Please enter a valid email address.',
    },
}

export const Success: Story = {
    args: {
        state: 'success',
        defaultValue: 'adil@birdiva.com',
        hint: 'Email is available.',
    },
}

export const Disabled: Story = {
    args: {
        state: 'disabled',
        defaultValue: 'locked@example.com',
        hint: 'This field cannot be edited.',
    },
}

export const MediumSize: Story = {
    args: { inputSize: 'md', label: 'Full name', placeholder: 'John Doe' },
}

export const WithIcons: Story = {
    args: {
        label: 'Search',
        placeholder: 'Search leads…',
        leadingIcon: <Icon name="search" size={18} />,
        trailingIcon: <Icon name="close" size={18} />,
    },
}

export const AllStates: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }} className="flex flex-col gap-6 max-w-sm">
            <Input label="Default" placeholder="Enter value" state="default" />
            <Input label="Error" placeholder="Enter value" state="error" defaultValue="bad input" hint="This field is required." />
            <Input label="Success" placeholder="Enter value" state="success" defaultValue="correct@email.com" hint="Looks good!" />
            <Input label="Disabled" placeholder="Enter value" state="disabled" defaultValue="locked" />
        </div>
    ),
    parameters: { controls: { disable: true } },
}
