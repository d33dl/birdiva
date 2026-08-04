import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Toggle } from '@/components/ui/Toggle'

const meta: Meta<typeof Toggle> = {
    title: 'Design System/Toggle',
    component: Toggle,
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }}><Story /></div>],
    argTypes: {
        label: { control: 'text' },
        disabled: { control: 'boolean' },
    },
    args: { label: 'Enable automation', disabled: false },
}
export default meta
type Story = StoryObj<typeof Toggle>

export const LargeOff: Story = { args: { label: 'Automation paused', size: 'lg' } }
export const LargeOn: Story = { args: { label: 'Automation active', size: 'lg', defaultChecked: true } }
export const MediumOff: Story = { args: { label: 'Automation paused', size: 'md' } }
export const MediumOn: Story = { args: { label: 'Automation active', size: 'md', defaultChecked: true } }
export const Disabled: Story = { args: { label: 'Locked setting', disabled: true } }
export const NoLabel: Story = { args: { label: undefined } }

export const AllStates: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{ fontSize: 11, color: '#7e7c8b', margin: 0 }}>Large</p>
            <Toggle label="Off" size="lg" />
            <Toggle label="On" size="lg" defaultChecked />
            <Toggle label="Disabled" size="lg" disabled />
            <p style={{ fontSize: 11, color: '#7e7c8b', margin: 0, marginTop: 8 }}>Medium</p>
            <Toggle label="Off" size="md" />
            <Toggle label="On" size="md" defaultChecked />
            <Toggle label="Disabled" size="md" disabled />
        </div>
    ),
    parameters: { controls: { disable: true } },
}

// ─── Interaction tests ────────────────────────────────────────────────────────

/** Starts unchecked → click turns it on → click turns it off again. */
export const ClickToToggle: Story = {
    name: 'Interaction: click toggles state',
    args: { label: 'Toggle me', size: 'lg' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        const checkbox = canvas.getByRole('switch')

        await expect(checkbox).not.toBeChecked()
        await userEvent.click(checkbox)
        await expect(checkbox).toBeChecked()
        await userEvent.click(checkbox)
        await expect(checkbox).not.toBeChecked()
    },
}

/** Disabled toggle does not change state on click. */
export const DisabledDoesNotToggle: Story = {
    name: 'Interaction: disabled ignores clicks',
    args: { label: 'Locked', size: 'lg', disabled: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        const checkbox = canvas.getByRole('switch')

        await expect(checkbox).toBeDisabled()
        await expect(checkbox).not.toBeChecked()
        await userEvent.click(checkbox, { pointerEventsCheck: 0 })
        await expect(checkbox).not.toBeChecked()
    },
}
