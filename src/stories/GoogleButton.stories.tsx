import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { GoogleButton } from '@/components/ui/GoogleButton'

const meta: Meta<typeof GoogleButton> = {
    title: 'Design System/GoogleButton',
    component: GoogleButton,
    parameters: { layout: 'centered' },
    argTypes: { disabled: { control: 'boolean' }, children: { control: 'text' } },
    args: { disabled: false, children: 'Continue with Google' },
    decorators: [
        (Story) => (
            <div style={{ width: 360 }}>
                <Story />
            </div>
        ),
    ],
}
export default meta
type Story = StoryObj<typeof GoogleButton>

export const Default: Story = {}
export const SigningIn: Story = { args: { children: 'Signing you in…', disabled: true } }
export const LogIn: Story = { args: { children: 'Log in with Google' } }
