import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ClientMarquee } from '@/components/ui/ClientMarquee'

const meta: Meta<typeof ClientMarquee> = {
    title: 'Design System/ClientMarquee',
    component: ClientMarquee,
    parameters: { layout: 'fullscreen' },
    argTypes: {
        size: { control: 'radio', options: ['md', 'sm'] },
        duration: { control: { type: 'range', min: 10, max: 90, step: 2 } },
        fade: { control: 'boolean' },
        label: { control: 'text' },
    },
    args: { size: 'md', duration: 48, fade: false },
}
export default meta
type Story = StoryObj<typeof ClientMarquee>

export const Default: Story = {}

export const Small: Story = {
    args: { size: 'sm', duration: 36, fade: true, label: 'Trusted by teams at' },
}

export const CustomList: Story = {
    args: {
        clients: [{ name: 'ABBYY' }, { name: 'Nebius' }, { name: 'Vispera' }, { name: 'IDT' }],
    },
}
