import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Link } from '@/components/ui/Link'

const meta: Meta<typeof Link> = {
    title: 'Design System/Link',
    component: Link,
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }}><Story /></div>],
    argTypes: {
        children: { control: 'text' },
        leadingIcon: { control: 'text' },
        trailingIcon: { control: 'text' },
        visited: { control: 'boolean' },
        disabled: { control: 'boolean' },
    },
    args: { children: 'Link text', visited: false, disabled: false },
}
export default meta
type Story = StoryObj<typeof Link>

export const Default: Story = { args: { children: 'View profile' } }
export const WithLeadingIcon: Story = { args: { children: 'Add connection', leadingIcon: 'person_add' } }
export const WithTrailingIcon: Story = { args: { children: 'Open in LinkedIn', trailingIcon: 'open_in_new' } }
export const Visited: Story = { args: { children: 'Already visited', visited: true } }
export const Disabled: Story = { args: { children: 'Unavailable link', disabled: true } }

export const AllStates: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }} className="flex flex-col gap-1 items-start">
            <Link href="#">Default</Link>
            <Link href="#" leadingIcon="person_add">With leading icon</Link>
            <Link href="#" trailingIcon="open_in_new">With trailing icon</Link>
            <Link href="#" visited>Visited</Link>
            <Link href="#" disabled>Disabled</Link>
        </div>
    ),
    parameters: { controls: { disable: true } },
}
