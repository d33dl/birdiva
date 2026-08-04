import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Select, ListItem } from '@/components/ui/Select'

const campaignOptions = [
    { value: 'active', label: 'Active' },
    { value: 'paused', label: 'Paused' },
    { value: 'draft', label: 'Draft' },
    { value: 'completed', label: 'Completed', disabled: true },
]

const meta: Meta = {
    title: 'Design System/Select',
    parameters: { layout: 'centered' },
    decorators: [(Story) => <div style={{ fontFamily: '"Google Sans Flex", sans-serif', minWidth: 280, padding: '20px 0 120px' }}><Story /></div>],
}
export default meta
type Story = StoryObj

export const Default: Story = {
    render: () => <Select options={campaignOptions} placeholder="Select status…" />,
}

export const WithValue: Story = {
    render: () => <Select options={campaignOptions} value="active" />,
}

export const Large: Story = {
    render: () => <Select options={campaignOptions} placeholder="Select status…" size="lg" />,
}

export const Disabled: Story = {
    render: () => <Select options={campaignOptions} placeholder="Select status…" disabled />,
}

export const ListItems: Story = {
    render: () => (
        <div className="flex flex-col bg-[var(--color-bg-secondary)] border border-[var(--color-border-secondary)] rounded-[8px] p-[var(--spacing-xs)] w-[160px] shadow-[var(--shadow-sm)]">
            <ListItem label="Default" />
            <ListItem label="Selected" selected />
            <ListItem label="Hover" />
            <ListItem label="Disabled" disabled />
        </div>
    ),
    name: 'List Items',
    parameters: { controls: { disable: true } },
}
