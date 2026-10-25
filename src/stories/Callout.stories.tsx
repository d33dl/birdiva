import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Callout } from '@/components/ui/Callout'
import { Button } from '@/components/ui/Button'

const meta: Meta<typeof Callout> = {
    title: 'Design System/Callout',
    component: Callout,
    parameters: { layout: 'padded' },
    argTypes: { tone: { control: 'radio', options: ['accent', 'warning'] } },
    args: {
        tone: 'accent',
        title: 'Your targeting changed.',
        children: 'Regenerate to rebuild the report with what’s here now.',
    },
}
export default meta
type Story = StoryObj<typeof Callout>

export const Accent: Story = {}

export const Warning: Story = {
    args: {
        tone: 'warning',
        title: 'This targeting is too broad to generate from.',
        children: 'Pick at least one industry. Pick at least one location.',
    },
}

export const WithAction: Story = {
    args: { action: <Button variant="primary" size="sm">Regenerate</Button> },
}
