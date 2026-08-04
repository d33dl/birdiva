import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Radio } from '@/components/ui/Radio'

const meta: Meta<typeof Radio> = {
    title: 'Design System/Radio',
    component: Radio,
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }}><Story /></div>],
    argTypes: {
        label: { control: 'text' },
        disabled: { control: 'boolean' },
    },
    args: { label: 'Radio option', disabled: false },
}
export default meta
type Story = StoryObj<typeof Radio>

export const Unchecked: Story = { args: { label: 'Option A' } }
export const Checked: Story = { args: { label: 'Option A', checked: true } }
export const Disabled: Story = { args: { label: 'Unavailable', disabled: true } }

export const RadioGroup: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }} className="flex flex-col gap-1">
            <Radio name="plan" label="Free plan" checked />
            <Radio name="plan" label="Pro plan — $29/mo" />
            <Radio name="plan" label="Enterprise" disabled />
        </div>
    ),
    parameters: { controls: { disable: true } },
}
