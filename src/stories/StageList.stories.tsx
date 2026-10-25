import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { StageList } from '@/components/ui/StageList'

const STAGES = [
    { key: 'read', label: 'Reading your material' },
    { key: 'position', label: 'Extracting product positioning' },
    { key: 'market', label: 'Mapping the addressable market' },
    { key: 'icp', label: 'Building your ICP and personas' },
    { key: 'accounts', label: 'Scoring target accounts' },
]

const meta: Meta<typeof StageList> = {
    title: 'Design System/StageList',
    component: StageList,
    parameters: { layout: 'padded' },
    argTypes: {
        activeIndex: { control: { type: 'range', min: 0, max: 4, step: 1 } },
    },
    args: { stages: STAGES, activeIndex: 2 },
}
export default meta
type Story = StoryObj<typeof StageList>

export const Default: Story = {}
export const JustStarted: Story = { args: { activeIndex: 0 } }
export const NearlyDone: Story = { args: { activeIndex: 4 } }
