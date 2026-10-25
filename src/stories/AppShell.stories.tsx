import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { AppShell } from '@/components/ui/AppShell'

const meta: Meta<typeof AppShell> = {
    title: 'Design System/AppShell',
    component: AppShell,
    parameters: { layout: 'fullscreen' },
    argTypes: {
        activeId: {
            control: 'select',
            options: ['dashboard', 'inbox', 'contacts', 'automation', 'target-accounts'],
        },
        accountType: { control: 'radio', options: ['free', 'pro'] },
    },
    args: { activeId: 'target-accounts', accountType: 'free', userName: 'Fura' },
}
export default meta
type Story = StoryObj<typeof AppShell>

export const Default: Story = {
    args: {
        children: (
            <div style={{ padding: 32, color: '#2e2a41' }}>
                <h1 style={{ margin: 0, fontSize: 26 }}>Page content</h1>
                <p style={{ color: '#7e7c8b' }}>Scrollable main region sits to the right of the sidebar.</p>
            </div>
        ),
    },
}
