import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Checkbox } from '@/components/ui/Checkbox'

const meta: Meta<typeof Checkbox> = {
    title: 'Design System/Checkbox',
    component: Checkbox,
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }}><Story /></div>],
    argTypes: {
        label: { control: 'text' },
        checked: { control: 'boolean' },
        disabled: { control: 'boolean' },
        inline: { control: 'boolean' },
    },
    args: { label: 'Checkbox text', disabled: false, inline: false },
}
export default meta
type Story = StoryObj<typeof Checkbox>

export const Unchecked: Story = { args: { label: 'Accept terms' } }
export const Checked: Story = { args: { label: 'Accept terms', checked: true } }
export const Disabled: Story = { args: { label: 'Unavailable option', disabled: true } }
export const DisabledChecked: Story = { args: { label: 'Locked option', defaultChecked: true, disabled: true } }
export const Inline: Story = { args: { label: 'Inline style', inline: true } }

export const AllStates: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }} className="flex flex-col gap-1">
            <Checkbox label="Unchecked" />
            <Checkbox label="Checked" defaultChecked />
            <Checkbox label="Disabled" disabled />
            <Checkbox label="Disabled + Checked" defaultChecked disabled />
            <Checkbox label="Inline style" inline defaultChecked />
        </div>
    ),
    parameters: { controls: { disable: true } },
}
