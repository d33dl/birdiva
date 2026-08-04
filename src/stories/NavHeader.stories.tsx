import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { DeskHeader, MobHeader } from '@/components/ui/NavHeader'

const meta: Meta = {
    title: 'Design System/NavHeader',
    parameters: { layout: 'centered' },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', padding: 32, background: '#f9f8ff' }}>
            <Story />
        </div>
    )],
}
export default meta
type Story = StoryObj

export const DeskGuest: Story = {
    render: () => <DeskHeader state="guest" />,
}

export const DeskLogged: Story = {
    render: () => <DeskHeader state="logged" />,
}

export const MobileGuest: Story = {
    render: () => <MobHeader state="guest" />,
}

export const MobileLogged: Story = {
    render: () => <MobHeader state="logged" />,
}
