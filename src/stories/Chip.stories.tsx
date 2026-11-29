import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Chip } from '@/components/ui/Chip'
import { CircleFlag } from '@/components/ui/CircleFlag'

const meta: Meta<typeof Chip> = {
    title: 'Design System/Chip',
    component: Chip,
    parameters: { layout: 'centered' },
    argTypes: {
        tone: { control: 'radio', options: ['default', 'accent', 'success'] },
        size: { control: 'radio', options: ['md', 'sm'] },
    },
    args: { children: 'Financial services', tone: 'default' },
}
export default meta
type Story = StoryObj<typeof Chip>

export const Default: Story = {}

export const Tones: Story = {
    render: (args) => (
        <div style={{ display: 'flex', gap: 8 }}>
            {(['default', 'accent', 'success'] as const).map((tone) => (
                <Chip key={tone} {...args} tone={tone}>
                    {tone}
                </Chip>
            ))}
        </div>
    ),
}

export const Small: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Chip size="sm" tone="accent">3</Chip>
            <Chip size="sm">Draft</Chip>
            <Chip size="sm" tone="success">Live</Chip>
        </div>
    ),
}

export const Clickable: Story = {
    args: {
        children: 'Mid-market · Central & Eastern Europe · 3 industries',
        onClick: () => {},
    },
}

/** Clickable chips used as filters: `pressed` marks the active one. */
export const PressedFilters: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: 8 }}>
            <Chip size="sm" tone="accent" pressed onClick={() => {}}>All countries</Chip>
            <Chip size="sm" pressed={false} onClick={() => {}}>Germany</Chip>
            <Chip size="sm" pressed={false} onClick={() => {}}>Poland</Chip>
        </div>
    ),
}

export const Removable: Story = {
    render: () => {
        const [items, setItems] = useState(['pl', 'cz', 'ro'])
        return (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {items.map((code) => (
                    <Chip
                        key={code}
                        leading={<CircleFlag code={code} size="xs" />}
                        onRemove={() => setItems((prev) => prev.filter((c) => c !== code))}
                    >
                        {code.toUpperCase()}
                    </Chip>
                ))}
                {items.length === 0 && <span style={{ color: '#7e7c8b' }}>All removed</span>}
            </div>
        )
    },
}
