import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { ChatComposer } from '@/components/ui/ChatComposer'

const meta: Meta<typeof ChatComposer> = {
    title: 'Design System/ChatComposer',
    component: ChatComposer,
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif', padding: 24, background: '#f9f8ff' }}><Story /></div>],
}
export default meta
type Story = StoryObj<typeof ChatComposer>

export const Default: Story = { args: { placeholder: 'Type your message' } }
/** Fills its container, e.g. under an inbox thread. */
export const Fluid: Story = {
    args: { placeholder: 'Reply on LinkedIn', fluid: true },
    decorators: [(Story) => <div style={{ width: 640 }}><Story /></div>],
}
export const LostConnection: Story = { args: { placeholder: 'Type your message', error: 'Lost connection' } }
