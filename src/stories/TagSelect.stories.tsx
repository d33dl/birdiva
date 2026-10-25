import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { TagSelect } from '@/components/ui/TagSelect'
import { CircleFlag, COUNTRY_NAMES } from '@/components/ui/CircleFlag'
import { DEPARTMENTS, SEGMENTS } from '@/lib/onboarding/targeting'

const meta: Meta<typeof TagSelect> = {
    title: 'Design System/TagSelect',
    component: TagSelect,
    parameters: { layout: 'padded' },
    argTypes: { disabled: { control: 'boolean' } },
}
export default meta
type Story = StoryObj<typeof TagSelect>

const COUNTRY_OPTIONS = Object.entries(COUNTRY_NAMES)
    .filter(([code]) => code !== 'eu')
    .map(([value, label]) => ({ value, label, leading: <CircleFlag code={value} size="xs" /> }))
    .sort((a, b) => a.label.localeCompare(b.label))

export const Countries: Story = {
    render: (args) => {
        const [value, setValue] = useState(['pl', 'cz'])
        return (
            <div style={{ maxWidth: 640 }}>
                <TagSelect
                    {...args}
                    options={COUNTRY_OPTIONS}
                    value={value}
                    onChange={setValue}
                    placeholder="Add a country…"
                    emptyLabel="No countries added."
                />
            </div>
        )
    },
}

export const Segments: Story = {
    render: (args) => {
        const [value, setValue] = useState(['Financial Services', 'Hospital & Health Care'])
        return (
            <div style={{ maxWidth: 640 }}>
                <TagSelect
                    {...args}
                    options={SEGMENTS.map((s) => ({ value: s, label: s }))}
                    value={value}
                    onChange={setValue}
                    placeholder="Add an industry…"
                    emptyLabel="No industries selected."
                />
            </div>
        )
    },
}

export const Departments: Story = {
    render: (args) => {
        const [value, setValue] = useState(['Sales', 'Product Management'])
        return (
            <div style={{ maxWidth: 640 }}>
                <TagSelect
                    {...args}
                    options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
                    value={value}
                    onChange={setValue}
                    placeholder="Add more departments"
                    emptyLabel="No departments selected."
                />
            </div>
        )
    },
}

export const Empty: Story = {
    render: (args) => {
        const [value, setValue] = useState<string[]>([])
        return (
            <div style={{ maxWidth: 640 }}>
                <TagSelect
                    {...args}
                    options={COUNTRY_OPTIONS}
                    value={value}
                    onChange={setValue}
                    placeholder="Add a country…"
                    emptyLabel="No countries added."
                />
            </div>
        )
    },
}
