import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { StepIndicator } from '@/components/ui/StepIndicator'

const STEPS = [
    { key: 'source', label: 'Your material' },
    { key: 'sign-in', label: 'Sign in' },
    { key: 'review', label: 'Confirm targeting' },
    { key: 'generating', label: 'Generating' },
    { key: 'preview', label: 'Your GTM' },
]

const meta: Meta<typeof StepIndicator> = {
    title: 'Design System/StepIndicator',
    component: StepIndicator,
    parameters: { layout: 'padded' },
    argTypes: {
        currentKey: { control: 'select', options: STEPS.map((s) => s.key) },
        orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
        numbered: { control: 'boolean' },
    },
    args: { steps: STEPS, currentKey: 'review', orientation: 'horizontal', numbered: false },
}
export default meta
type Story = StoryObj<typeof StepIndicator>

export const Default: Story = {}

export const Vertical: Story = {
    args: { orientation: 'vertical' },
}

export const VerticalNumbered: Story = {
    args: { orientation: 'vertical', numbered: true },
}

export const EveryPosition: Story = {
    render: (args) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {STEPS.map((s) => (
                <StepIndicator key={s.key} {...args} currentKey={s.key} />
            ))}
        </div>
    ),
}
