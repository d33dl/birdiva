import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Avatar } from '@/components/ui/Avatar'

const meta: Meta<typeof Avatar> = {
    title: 'Design System/Avatar',
    component: Avatar,
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }}><Story /></div>],
    argTypes: {
        type: { control: 'select', options: ['birdiva', 'client', 'company', 'no-picture'] },
        size: { control: 'radio', options: ['sm', 'md'] },
    },
    args: { type: 'birdiva', size: 'sm' },
}
export default meta
type Story = StoryObj<typeof Avatar>

export const Birdiva: Story = { args: { type: 'birdiva', size: 'sm' } }
export const BirdivaLarge: Story = { args: { type: 'birdiva', size: 'md' } }
export const NoPicture: Story = { args: { type: 'no-picture', size: 'sm' } }
export const NoPictureLarge: Story = { args: { type: 'no-picture', size: 'md' } }
export const Company: Story = { args: { type: 'company', size: 'md' } }

export const AllTypes: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }} className="flex items-center gap-4">
            <div className="flex flex-col items-center gap-2">
                <Avatar type="birdiva" size="sm" />
                <span className="text-[11px] text-[var(--color-text-placeholder)]">Birdiva sm</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Avatar type="birdiva" size="md" />
                <span className="text-[11px] text-[var(--color-text-placeholder)]">Birdiva md</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Avatar type="no-picture" size="sm" />
                <span className="text-[11px] text-[var(--color-text-placeholder)]">Person sm</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Avatar type="no-picture" size="md" />
                <span className="text-[11px] text-[var(--color-text-placeholder)]">Person md</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Avatar type="company" size="md" />
                <span className="text-[11px] text-[var(--color-text-placeholder)]">Company</span>
            </div>
        </div>
    ),
    parameters: { controls: { disable: true } },
}
