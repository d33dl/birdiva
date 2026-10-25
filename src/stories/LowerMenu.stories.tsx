import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { LowerMenu } from '@/components/ui/LowerMenu'

const meta: Meta<typeof LowerMenu> = {
    title: 'Design System/LowerMenu',
    component: LowerMenu,
    parameters: { layout: 'centered' },
    argTypes: {
        accountType: { control: 'radio', options: ['free', 'pro'] },
        userName: { control: 'text' },
    },
    args: { accountType: 'free', userName: 'Fura' },
    decorators: [
        (Story) => (
            <div style={{ width: 282, background: '#fff', padding: 12, borderRadius: 12 }}>
                <Story />
            </div>
        ),
    ],
}
export default meta
type Story = StoryObj<typeof LowerMenu>

export const Free: Story = {}
export const Pro: Story = { args: { accountType: 'pro' } }
